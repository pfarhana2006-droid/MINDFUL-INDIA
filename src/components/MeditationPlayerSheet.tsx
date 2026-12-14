import { useEffect, useState } from "react";
import { X, Play, Pause, Volume2, CheckCircle2, RotateCcw } from "lucide-react";
import type { Meditation } from "../types/wellness";
import { soundEngine } from "../utils/soundEngine";
import { MediaArtwork } from "./MediaArtwork";

interface MeditationPlayerSheetProps {
  meditation: Meditation | null;
  onClose: () => void;
  onComplete: (minutes: number) => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MeditationPlayerSheet({
  meditation,
  onClose,
  onComplete,
}: MeditationPlayerSheetProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [volume, setVolume] = useState(0.35);
  const [completedMessage, setCompletedMessage] = useState(false);

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(false);
    setCompletedMessage(false);
    soundEngine.stop();
    return () => {
      soundEngine.stop();
    };
  }, [meditation?.id]);

  useEffect(() => {
    if (!isPlaying || !meditation) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= meditation.durationSeconds) {
          soundEngine.stop();
          setIsPlaying(false);
          setCompletedMessage(true);
          onComplete(Math.round(meditation.durationSeconds / 60));
          return meditation.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, meditation, onComplete]);

  if (!meditation) return null;

  const togglePlay = () => {
    if (isPlaying) {
      soundEngine.stop();
      setIsPlaying(false);
    } else {
      if (elapsed >= meditation.durationSeconds) {
        setElapsed(0);
        setCompletedMessage(false);
      }
      soundEngine.start(meditation.soundProfile, volume);
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    soundEngine.stop();
    setIsPlaying(false);
    setElapsed(0);
    setCompletedMessage(false);
  };

  const handleFinishEarly = () => {
    soundEngine.stop();
    setIsPlaying(false);
    const loggedMins = Math.max(1, Math.round(elapsed / 60));
    onComplete(loggedMins);
    setCompletedMessage(true);
  };

  const handleVolumeChange = (next: number) => {
    setVolume(next);
    soundEngine.setVolume(next);
  };

  const progressPct = Math.min(
    100,
    (elapsed / Math.max(1, meditation.durationSeconds)) * 100
  );

  // 12-second calm breathing cadence: 4s inhale, 2s hold, 6s exhale
  const cycleSec = elapsed % 12;
  const breathCue = !isPlaying
    ? "Press play to begin"
    : cycleSec < 4
      ? "Inhale gently"
      : cycleSec < 6
        ? "Soft pause"
        : "Exhale slowly";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18211D]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={meditation.title}
    >
      <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-[#E1E6E1] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Grab handle on mobile */}
        <div className="sm:hidden w-10 h-1.5 bg-[#D4DCD5] rounded-full mx-auto mt-3" />

        <div className="flex items-center justify-between px-6 pt-4 pb-3 border-b border-[#EEF2EE]">
          <div className="min-w-0">
            <p className="text-xs text-[#5B6761] truncate">
              {meditation.category} · {meditation.duration}
            </p>
            <h3 className="text-lg font-display font-medium text-[#18211D] truncate">
              {meditation.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.stop();
              onClose();
            }}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#5B6761] hover:bg-[#F1F4F1] transition-colors"
            aria-label="Close meditation player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="relative h-44 rounded-2xl overflow-hidden border border-[#E1E6E1]">
            <MediaArtwork
              src={meditation.coverImage}
              alt={meditation.title}
              category={meditation.category}
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18211D]/70 via-[#18211D]/20 to-transparent flex flex-col justify-end p-4">
              <p className="text-white text-sm font-medium">{breathCue}</p>
              <p className="text-white/80 text-xs mt-0.5 truncate">
                {meditation.audioFile}
              </p>
            </div>
          </div>

          <p className="text-sm text-[#49554F] leading-relaxed">
            {meditation.description}
          </p>

          {/* Progress & Timer */}
          <div className="space-y-2">
            <div className="h-2 bg-[#E9EEE9] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1F4E3D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#5B6761] tabular-nums">
              <span>{formatTime(elapsed)}</span>
              <span>{formatTime(meditation.durationSeconds)}</span>
            </div>
          </div>

          {completedMessage && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#ECF3EE] text-[#1F4E3D] text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Session saved to your mindful minutes today.</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#DCE3DC] text-[#49554F] hover:bg-[#F5F7F5] transition-colors"
              aria-label="Reset session"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#1F4E3D] text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#193F31] active:scale-[0.99] transition-all whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause Audio</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>{elapsed > 0 ? "Resume Session" : "Play Session"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleFinishEarly}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE3DC] text-xs font-medium text-[#1F4E3D] hover:bg-[#ECF3EE] transition-colors whitespace-nowrap shrink-0"
            >
              Log Session
            </button>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-3 pt-1">
            <Volume2 className="w-4 h-4 text-[#5B6761] shrink-0" />
            <input
              type="range"
              min={0.05}
              max={0.8}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Ambient volume"
              className="w-full accent-[#1F4E3D] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
