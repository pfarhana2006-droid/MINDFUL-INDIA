import { useEffect, useRef, useState } from "react";
import { Send, RotateCcw, AlertCircle, PhoneCall } from "lucide-react";
import type { CoachMessage, MoodCheckIn } from "../types/wellness";

interface CoachTabProps {
  messages: CoachMessage[];
  userGoal: string;
  todayMood: MoodCheckIn["mood"] | null;
  onAddMessage: (msg: CoachMessage) => void;
  onResetChat: () => void;
}

const STARTER_PROMPTS = [
  "I feel overwhelmed with work deadlines and family expectations.",
  "Help me unwind before sleep tonight.",
  "Guide me through a 2-minute grounding exercise.",
  "How can I build a realistic daily habit without burning out?",
];

export function CoachTab({
  messages,
  userGoal,
  todayMood,
  onAddMessage,
  onResetChat,
}: CoachTabProps) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [languageStyle, setLanguageStyle] = useState<"English" | "Hinglish">(
    "English"
  );
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    const userMsg: CoachMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    onAddMessage(userMsg);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          userGoal,
          currentMood: todayMood ?? undefined,
          languagePreference:
            languageStyle === "Hinglish"
              ? "Warm natural Hinglish (a gentle blend of English and simple everyday Hindi phrases)"
              : "Warm, clear English tailored for India",
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "Could not get a response from the AI Coach."
        );
      }

      onAddMessage({
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong reaching the AI Coach."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-11.5rem)] lg:h-[calc(100dvh-5rem)] bg-white rounded-3xl border border-[#E1E6E1] overflow-hidden">
      {/* Header Bar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[#EEF2EE] flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h1 className="text-lg font-display font-medium text-[#18211D] truncate">
            AI Wellness Coach
          </h1>
          <p className="text-xs text-[#5B6761] truncate">
            Compassionate reflection{todayMood ? ` · Mood: ${todayMood}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center p-1 bg-[#EAEFEA] rounded-xl">
            {(["English", "Hinglish"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageStyle(lang)}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  languageStyle === lang
                    ? "bg-white text-[#18211D] shadow-sm"
                    : "text-[#5B6761] hover:text-[#18211D]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onResetChat}
            aria-label="Start new conversation"
            title="New conversation"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#DCE3DC] text-[#49554F] hover:bg-[#F5F7F5] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? "bg-[#1F4E3D] text-white rounded-br-md"
                    : "bg-[#F4F6F4] text-[#18211D] rounded-bl-md"
                }`}
              >
                {msg.content}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[#F4F6F4] text-[#5B6761] rounded-2xl rounded-bl-md px-4 py-3 text-sm">
              Reflecting with you...
            </div>
          </div>
        )}

        {messages.length <= 1 && !isLoading && (
          <div className="pt-2 space-y-2">
            <p className="text-xs text-[#5B6761]">Suggested starting points</p>
            <div className="flex flex-wrap gap-2">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="text-left min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DCE3DC] bg-white text-xs text-[#334039] hover:bg-[#F2F6F2] transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FDF2F2] border border-[#F2D0D0] text-[#7D2B2B] text-xs leading-relaxed"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Care Note & Composer */}
      <div className="border-t border-[#EEF2EE] bg-[#FAFBF9] px-4 sm:px-6 py-3 space-y-2.5 shrink-0">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#5B6761]">
          <span>Wellness companion · Not a medical diagnosis</span>
          <a
            href="tel:14416"
            className="inline-flex items-center gap-1 text-[#1F4E3D] font-medium hover:underline whitespace-nowrap"
          >
            <PhoneCall className="w-3 h-3" />
            <span>Tele MANAS 14416</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Share what's on your mind..."
            disabled={isLoading}
            maxLength={1500}
            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#D8E0D8] text-sm text-[#18211D] placeholder:text-[#7B8680] focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="min-h-[44px] min-w-[44px] px-4 rounded-xl bg-[#1F4E3D] text-white flex items-center justify-center hover:bg-[#193F31] disabled:opacity-45 transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
