import { useEffect, useRef, useState } from "react";
import { Brain, Grid3X3, Eye, Calculator, Sparkles, RotateCcw } from "lucide-react";
import type { BrainGameScores } from "../types/wellness";

interface BrainGamesViewProps {
  scores: BrainGameScores;
  onUpdateScore: (key: keyof BrainGameScores, value: number) => void;
}

type GameId = "memory" | "stroop" | "math" | "sequence";

function playTone(freq: number, duration = 0.11) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
    window.setTimeout(() => ctx.close().catch(() => {}), 250);
  } catch {
    // ignore audio errors
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Pattern Memory Grid                                                     */
/* -------------------------------------------------------------------------- */
function MemoryGridGame({
  bestLevel,
  onNewBest,
}: {
  bestLevel: number;
  onNewBest: (lvl: number) => void;
}) {
  const [phase, setPhase] = useState<"TITLE_MENU" | "SHOWING" | "PLAYING" | "GAME_OVER">(
    "TITLE_MENU"
  );
  const [level, setLevel] = useState(1);
  const [pattern, setPattern] = useState<number[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [wrongTile, setWrongTile] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startLevel = (nextLevel: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const count = Math.min(10, nextLevel + 2);
    const pool = Array.from({ length: 16 }, (_, i) => i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const nextPattern = pool.slice(0, count);
    setLevel(nextLevel);
    setPattern(nextPattern);
    setSelected([]);
    setWrongTile(null);
    setPhase("SHOWING");

    timerRef.current = window.setTimeout(() => {
      setPhase("PLAYING");
    }, Math.max(950, 1600 - nextLevel * 70));
  };

  const handleTileClick = (idx: number) => {
    if (phase !== "PLAYING" || selected.includes(idx)) return;

    if (pattern.includes(idx)) {
      playTone(523.25);
      const nextSelected = [...selected, idx];
      setSelected(nextSelected);

      if (nextSelected.length === pattern.length) {
        onNewBest(level);
        playTone(659.25, 0.18);
        timerRef.current = window.setTimeout(() => {
          startLevel(level + 1);
        }, 550);
      }
    } else {
      playTone(220, 0.22);
      setWrongTile(idx);
      onNewBest(Math.max(0, level - 1));
      setPhase("GAME_OVER");
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-display font-medium text-[#18211D]">
            Pattern Memory Grid
          </h3>
          <p className="text-xs text-[#5B6761] tabular-nums">
            Level {level} · Best Level: {bestLevel}
          </p>
        </div>

        <button
          type="button"
          onClick={() => startLevel(1)}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F2F5F2] text-[#1F4E3D] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#E5ECE6] whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{phase === "TITLE_MENU" ? "Start" : "Restart"}</span>
        </button>
      </div>

      {phase === "TITLE_MENU" ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-sm text-[#49554F] max-w-sm mx-auto leading-relaxed">
            Memorize the highlighted green tiles for a brief moment, then tap them back from memory.
          </p>
          <button
            type="button"
            onClick={() => startLevel(1)}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#193F31] transition-colors"
          >
            Start Game
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-medium text-center text-[#1F4E3D]">
            {phase === "SHOWING"
              ? "Observe the highlighted pattern..."
              : phase === "PLAYING"
                ? `Tap ${pattern.length - selected.length} remaining tile${pattern.length - selected.length === 1 ? "" : "s"}`
                : `Round ended on Level ${level}.`}
          </p>

          <div className="grid grid-cols-4 gap-2.5 max-w-xs mx-auto">
            {Array.from({ length: 16 }, (_, idx) => {
              const isInPattern = pattern.includes(idx);
              const isSelected = selected.includes(idx);
              const isWrong = wrongTile === idx;
              const lit =
                (phase === "SHOWING" && isInPattern) ||
                isSelected ||
                (phase === "GAME_OVER" && isInPattern);

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTileClick(idx)}
                  disabled={phase !== "PLAYING"}
                  aria-label={`Grid tile ${idx + 1}`}
                  className={`aspect-square min-h-[54px] rounded-2xl border transition-all duration-150 ${
                    isWrong
                      ? "bg-[#C94A4A] border-[#C94A4A]"
                      : lit
                        ? "bg-[#1F4E3D] border-[#1F4E3D] scale-[0.98]"
                        : "bg-[#F3F6F3] border-[#DCE3DC] hover:bg-[#E7EDE7]"
                  }`}
                />
              );
            })}
          </div>

          {phase === "GAME_OVER" && (
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => startLevel(1)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31]"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Color-Word Focus (Stroop)                                               */
/* -------------------------------------------------------------------------- */
const STROOP_COLORS = [
  { name: "Forest", hex: "#1F4E3D" },
  { name: "Amber", hex: "#B45309" },
  { name: "Cobalt", hex: "#1D4ED8" },
  { name: "Crimson", hex: "#B91C1C" },
] as const;

function StroopFocusGame({
  bestScore,
  onNewBest,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
}) {
  const [phase, setPhase] = useState<"TITLE_MENU" | "PLAYING" | "GAME_OVER">("TITLE_MENU");
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [inkIdx, setInkIdx] = useState(1);

  const nextPrompt = () => {
    const w = Math.floor(Math.random() * STROOP_COLORS.length);
    let i = Math.floor(Math.random() * STROOP_COLORS.length);
    if (i === w) i = (i + 1) % STROOP_COLORS.length;
    setWordIdx(w);
    setInkIdx(i);
  };

  useEffect(() => {
    if (phase !== "PLAYING") return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase("GAME_OVER");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase === "GAME_OVER") {
      onNewBest(score);
    }
  }, [phase, score, onNewBest]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    nextPrompt();
    setPhase("PLAYING");
  };

  const handleChoice = (idx: number) => {
    if (phase !== "PLAYING") return;
    if (idx === inkIdx) {
      playTone(587.33);
      setScore((s) => s + 1);
    } else {
      playTone(220);
      setScore((s) => Math.max(0, s - 1));
    }
    nextPrompt();
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-display font-medium text-[#18211D]">
            Color-Word Focus
          </h3>
          <p className="text-xs text-[#5B6761] tabular-nums">
            Score: {score} · Time: {timeLeft}s · Best: {bestScore}
          </p>
        </div>
        <button
          type="button"
          onClick={startGame}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F2F5F2] text-[#1F4E3D] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#E5ECE6] whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{phase === "TITLE_MENU" ? "Start" : "Restart"}</span>
        </button>
      </div>

      {phase === "TITLE_MENU" ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-sm text-[#49554F] max-w-sm mx-auto leading-relaxed">
            Tap the button matching the <strong>ink color</strong> of the word—not what the word spells. Great for impulse control and attention.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#193F31]"
          >
            Start 30s Sprint
          </button>
        </div>
      ) : phase === "GAME_OVER" ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-2xl font-display font-medium text-[#18211D] tabular-nums">
            Final Score: {score}
          </p>
          <p className="text-xs text-[#5B6761]">
            Best Score: {Math.max(bestScore, score)}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31]"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="py-8 rounded-2xl bg-[#F7F9F7] border border-[#E5EBE5] text-center">
            <p className="text-xs text-[#5B6761] mb-2">Tap the INK color</p>
            <p
              className="text-4xl font-display font-semibold tracking-tight"
              style={{ color: STROOP_COLORS[inkIdx].hex }}
            >
              {STROOP_COLORS[wordIdx].name}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {STROOP_COLORS.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => handleChoice(idx)}
                className="min-h-[48px] px-4 py-3 rounded-xl border border-[#DCE3DC] bg-white hover:bg-[#F4F7F4] text-sm font-medium flex items-center justify-center gap-2.5 transition-colors"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-[#18211D]">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Mental Math Sprint                                                      */
/* -------------------------------------------------------------------------- */
interface MathQuestion {
  prompt: string;
  answer: number;
  choices: number[];
}

function createMathQuestion(): MathQuestion {
  const ops = ["+", "-", "×"] as const;
  const op = ops[Math.floor(Math.random() * ops.length)];
  let a = Math.floor(Math.random() * 24) + 6;
  let b = Math.floor(Math.random() * 14) + 3;
  if (op === "×") {
    a = Math.floor(Math.random() * 11) + 3;
    b = Math.floor(Math.random() * 9) + 2;
  } else if (op === "-" && b > a) {
    [a, b] = [b, a];
  }
  const answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
  const set = new Set<number>([answer]);
  while (set.size < 4) {
    const delta = (Math.floor(Math.random() * 7) + 1) * (Math.random() > 0.5 ? 1 : -1);
    const candidate = answer + delta;
    if (candidate >= 0) set.add(candidate);
  }
  const choices = Array.from(set).sort(() => Math.random() - 0.5);
  return { prompt: `${a} ${op} ${b}`, answer, choices };
}

function MentalMathGame({
  bestScore,
  onNewBest,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
}) {
  const [phase, setPhase] = useState<"TITLE_MENU" | "PLAYING" | "GAME_OVER">("TITLE_MENU");
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState<MathQuestion>(() => createMathQuestion());

  useEffect(() => {
    if (phase !== "PLAYING") return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPhase("GAME_OVER");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "GAME_OVER") onNewBest(score);
  }, [phase, score, onNewBest]);

  const start = () => {
    setScore(0);
    setTimeLeft(45);
    setQuestion(createMathQuestion());
    setPhase("PLAYING");
  };

  const handleAnswer = (val: number) => {
    if (phase !== "PLAYING") return;
    if (val === question.answer) {
      playTone(587.33);
      setScore((s) => s + 1);
    } else {
      playTone(220);
    }
    setQuestion(createMathQuestion());
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-display font-medium text-[#18211D]">
            Mental Math Sprint
          </h3>
          <p className="text-xs text-[#5B6761] tabular-nums">
            Score: {score} · Time: {timeLeft}s · Best: {bestScore}
          </p>
        </div>
        <button
          type="button"
          onClick={start}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F2F5F2] text-[#1F4E3D] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#E5ECE6] whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{phase === "TITLE_MENU" ? "Start" : "Restart"}</span>
        </button>
      </div>

      {phase === "TITLE_MENU" ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-sm text-[#49554F] max-w-sm mx-auto leading-relaxed">
            Sharpen quick mental calculation and processing speed in a 45-second calm sprint.
          </p>
          <button
            type="button"
            onClick={start}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#193F31]"
          >
            Start 45s Sprint
          </button>
        </div>
      ) : phase === "GAME_OVER" ? (
        <div className="py-8 text-center space-y-4">
          <p className="text-2xl font-display font-medium text-[#18211D] tabular-nums">
            Solved: {score}
          </p>
          <p className="text-xs text-[#5B6761]">
            Best Score: {Math.max(bestScore, score)}
          </p>
          <button
            type="button"
            onClick={start}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31]"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="py-8 rounded-2xl bg-[#F7F9F7] border border-[#E5EBE5] text-center">
            <p className="text-4xl font-display font-medium text-[#18211D] tabular-nums">
              {question.prompt} = ?
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {question.choices.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => handleAnswer(choice)}
                className="min-h-[52px] rounded-xl border border-[#DCE3DC] bg-white hover:bg-[#ECF3EE] text-lg font-medium text-[#18211D] tabular-nums transition-colors"
              >
                {choice}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Logic Sequence Puzzle                                                   */
/* -------------------------------------------------------------------------- */
interface SequencePuzzle {
  terms: number[];
  answer: number;
  choices: number[];
  ruleHint: string;
}

function createSequencePuzzle(): SequencePuzzle {
  const kind = Math.floor(Math.random() * 4);
  let terms: number[] = [];
  let answer = 0;
  let ruleHint = "";

  if (kind === 0) {
    // Arithmetic
    const start = Math.floor(Math.random() * 12) + 2;
    const step = Math.floor(Math.random() * 7) + 3;
    terms = [start, start + step, start + step * 2, start + step * 3];
    answer = start + step * 4;
    ruleHint = `Add ${step} each step.`;
  } else if (kind === 1) {
    // Increasing differences
    const start = Math.floor(Math.random() * 6) + 1;
    const base = Math.floor(Math.random() * 3) + 2;
    terms = [
      start,
      start + base,
      start + base + (base + 1),
      start + base + (base + 1) + (base + 2),
    ];
    answer = terms[3] + (base + 3);
    ruleHint = `Difference increases by +1 each step.`;
  } else if (kind === 2) {
    // Geometric doubling/tripling
    const start = Math.floor(Math.random() * 4) + 2;
    const factor = Math.random() > 0.4 ? 2 : 3;
    terms = [start, start * factor, start * factor ** 2, start * factor ** 3];
    answer = start * factor ** 4;
    ruleHint = `Multiply by ${factor} each step.`;
  } else {
    // Fibonacci-like
    const a = Math.floor(Math.random() * 4) + 1;
    const b = Math.floor(Math.random() * 5) + 2;
    const c = a + b;
    const d = b + c;
    terms = [a, b, c, d];
    answer = c + d;
    ruleHint = `Each number is the sum of the previous two.`;
  }

  const set = new Set<number>([answer]);
  while (set.size < 4) {
    const offset = (Math.floor(Math.random() * 6) + 1) * (Math.random() > 0.5 ? 1 : -1);
    if (answer + offset > 0) set.add(answer + offset);
  }

  return {
    terms,
    answer,
    choices: Array.from(set).sort(() => Math.random() - 0.5),
    ruleHint,
  };
}

function LogicSequenceGame({
  bestStreak,
  onNewBest,
}: {
  bestStreak: number;
  onNewBest: (streak: number) => void;
}) {
  const [puzzle, setPuzzle] = useState<SequencePuzzle>(() => createSequencePuzzle());
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handlePick = (choice: number) => {
    if (feedback) return;
    if (choice === puzzle.answer) {
      playTone(659.25);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      onNewBest(nextStreak);
      setFeedback(`Correct — ${puzzle.ruleHint}`);
    } else {
      playTone(220);
      setStreak(0);
      setFeedback(`Answer was ${puzzle.answer} — ${puzzle.ruleHint}`);
    }
  };

  const handleNext = () => {
    setFeedback(null);
    setPuzzle(createSequencePuzzle());
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-display font-medium text-[#18211D]">
            Logic Pattern Sequence
          </h3>
          <p className="text-xs text-[#5B6761] tabular-nums">
            Current Streak: {streak} · Best Streak: {bestStreak}
          </p>
        </div>
      </div>

      <div className="py-7 px-4 rounded-2xl bg-[#F7F9F7] border border-[#E5EBE5] text-center space-y-2">
        <p className="text-xs text-[#5B6761]">Find the next number in the sequence</p>
        <p className="text-2xl sm:text-3xl font-display font-medium text-[#18211D] tabular-nums tracking-wide">
          {puzzle.terms.join("  ·  ")}  ·  ?
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {puzzle.choices.map((c) => (
          <button
            key={c}
            type="button"
            disabled={Boolean(feedback)}
            onClick={() => handlePick(c)}
            className={`min-h-[52px] rounded-xl border text-lg font-medium tabular-nums transition-colors ${
              feedback && c === puzzle.answer
                ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                : "border-[#DCE3DC] bg-white hover:bg-[#ECF3EE] text-[#18211D]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#ECF3EE] text-[#1F4E3D] text-xs">
          <span>{feedback}</span>
          <button
            type="button"
            onClick={handleNext}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#1F4E3D] text-white font-medium whitespace-nowrap shrink-0"
          >
            Next Puzzle
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Brain Games Hub                                                       */
/* -------------------------------------------------------------------------- */
const GAME_LIST: Array<{
  id: GameId;
  title: string;
  subtitle: string;
  icon: typeof Brain;
}> = [
  {
    id: "memory",
    title: "Pattern Memory",
    subtitle: "Spatial working memory",
    icon: Grid3X3,
  },
  {
    id: "stroop",
    title: "Color-Word Focus",
    subtitle: "Attention & impulse control",
    icon: Eye,
  },
  {
    id: "math",
    title: "Mental Math",
    subtitle: "Processing speed",
    icon: Calculator,
  },
  {
    id: "sequence",
    title: "Logic Sequence",
    subtitle: "Pattern reasoning",
    icon: Sparkles,
  },
];

export function BrainGamesView({ scores, onUpdateScore }: BrainGamesViewProps) {
  const [activeGame, setActiveGame] = useState<GameId>("memory");

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-display font-medium text-[#18211D]">
          Mind &amp; Brain Games
        </h2>
        <p className="text-sm text-[#5B6761]">
          Short, calm cognitive exercises to sharpen memory, focus, calculation, and reasoning.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {GAME_LIST.map((game) => {
          const Icon = game.icon;
          const active = activeGame === game.id;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => setActiveGame(game.id)}
              className={`min-h-[76px] p-3.5 rounded-2xl border text-left transition-colors flex flex-col justify-between ${
                active
                  ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                  : "bg-white border-[#E1E6E1] text-[#18211D] hover:bg-[#F3F6F3]"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#1F4E3D]"}`} />
              <div className="mt-2">
                <p className="text-xs font-semibold truncate">{game.title}</p>
                <p
                  className={`text-[11px] truncate ${
                    active ? "text-white/80" : "text-[#5B6761]"
                  }`}
                >
                  {game.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activeGame === "memory" && (
        <MemoryGridGame
          bestLevel={scores.memoryBestLevel}
          onNewBest={(lvl) => onUpdateScore("memoryBestLevel", lvl)}
        />
      )}

      {activeGame === "stroop" && (
        <StroopFocusGame
          bestScore={scores.stroopBestScore}
          onNewBest={(s) => onUpdateScore("stroopBestScore", s)}
        />
      )}

      {activeGame === "math" && (
        <MentalMathGame
          bestScore={scores.mathBestScore}
          onNewBest={(s) => onUpdateScore("mathBestScore", s)}
        />
      )}

      {activeGame === "sequence" && (
        <LogicSequenceGame
          bestStreak={scores.sequenceBestStreak}
          onNewBest={(st) => onUpdateScore("sequenceBestStreak", st)}
        />
      )}
    </div>
  );
}
