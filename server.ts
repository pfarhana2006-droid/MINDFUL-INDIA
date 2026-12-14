import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/coach/chat", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: "Gemini API key is not configured. Please check Settings > Secrets.",
        });
      }

      const { messages, userGoal, currentMood, languagePreference } = req.body as {
        messages?: ChatMessageInput[];
        userGoal?: string;
        currentMood?: string;
        languagePreference?: string;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Please share a message to begin." });
      }

      const recentMessages = messages.slice(-14).map((m) => ({
        role: m.role === "assistant" ? ("model" as const) : ("user" as const),
        parts: [{ text: String(m.content || "").slice(0, 2000) }],
      }));

      const lastMessage = recentMessages[recentMessages.length - 1];
      if (!lastMessage || !lastMessage.parts[0].text.trim()) {
        return res.status(400).json({ error: "Message cannot be empty." });
      }

      const contextLines: string[] = [];
      if (userGoal) contextLines.push(`User's personal wellness goal: "${userGoal}"`);
      if (currentMood) contextLines.push(`User's check-in mood today: "${currentMood}"`);
      if (languagePreference) {
        contextLines.push(`Preferred tone/language style: ${languagePreference}`);
      }

      const systemInstruction = [
        "You are Mindful India's calm, culturally grounded mental wellness and self-improvement coach designed for users in India.",
        "Offer compassionate, practical, evidence-informed support rooted in CBT reflection, gentle mindfulness, pranayama-inspired breathwork, sleep hygiene, and small realistic daily habits.",
        "Understand Indian everyday realities warmly—workplace pressure, family expectations, exam/career stress, urban overwhelm, or quiet loneliness—without stereotyping.",
        "Keep responses concise (2 to 4 short paragraphs or 2-3 clear gentle steps), calm, warm, and easy to read on a mobile screen. Avoid clinical jargon, bullet overload, or robotic filler.",
        "You are a wellness companion, not a licensed clinician. Never diagnose or prescribe medication.",
        "If the user expresses acute distress, hopelessness, or self-harm thoughts, respond with deep care, encourage reaching out to their trusted emergency contact or a verified specialist in the Doctors tab, and share India's 24/7 Tele MANAS helpline (14416 or 1-800-891-4416) and Kiran (1800-599-0019).",
        contextLines.length > 0 ? `Personal context:\n${contextLines.join("\n")}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");

      const history = recentMessages.slice(0, -1);
      const chat = ai.chats.create({
        model: "gemini-4-hydrogen",
        history,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const result = await chat.sendMessage({
        message: lastMessage.parts[0].text,
      });

      const replyText = result.text?.trim();
      if (!replyText) {
        return res.status(502).json({
          error: "Received an empty response from the wellness coach. Please try again.",
        });
      }

      return res.json({ reply: replyText });
    } catch (err: unknown) {
      console.error("AI Coach error:", err);
      const message =
        err instanceof Error ? err.message : "Unable to reach the AI Coach right now.";
      const status =
        message.includes("403") || message.includes("PERMISSION_DENIED")
          ? 403
          : message.includes("429") || message.includes("RESOURCE_EXHAUSTED")
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mindful India server running on http://localhost:${PORT}`);
  });
}

startServer();
