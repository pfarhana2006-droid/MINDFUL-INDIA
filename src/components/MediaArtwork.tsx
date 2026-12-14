import { useState } from "react";
import { Wind, Moon, Sparkles, Headphones, Sun } from "lucide-react";
import type { MeditationCategory } from "../types/wellness";

interface MediaArtworkProps {
  src?: string;
  alt: string;
  className?: string;
  category?: MeditationCategory;
  initials?: string;
  variant?: "meditation" | "avatar";
}

const CATEGORY_GRADIENTS: Record<MeditationCategory, string> = {
  Morning: "from-[#DDE7DF] via-[#EBF1EC] to-[#D4E0D8]",
  Breathwork: "from-[#DCE6E3] via-[#EAF0EE] to-[#CFDCD7]",
  "Stress Relief": "from-[#E1E6DF] via-[#EFF2ED] to-[#D6DDD3]",
  Focus: "from-[#DAE4E8] via-[#EBF0F2] to-[#CEDCE2]",
  Sleep: "from-[#D5DCE3] via-[#E3E8EE] to-[#C6D0DA]",
};

export function MediaArtwork({
  src,
  alt,
  className = "",
  category = "Morning",
  initials,
  variant = "meditation",
}: MediaArtworkProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  if (variant === "avatar") {
    const letters = (initials || alt)
      .split(" ")
      .filter((part) => part && !part.startsWith("Dr."))
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("");

    return (
      <div
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#DCE5DE] to-[#C8D7CC] text-[#1F4E3D] font-display font-medium select-none ${className}`}
      >
        <span>{letters || "S"}</span>
      </div>
    );
  }

  const Icon =
    category === "Sleep"
      ? Moon
      : category === "Breathwork"
        ? Wind
        : category === "Focus"
          ? Headphones
          : category === "Morning"
            ? Sun
            : Sparkles;

  return (
    <div
      aria-label={alt}
      className={`relative flex items-center justify-center bg-gradient-to-br ${CATEGORY_GRADIENTS[category]} text-[#1F4E3D]/70 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_70%_25%,rgba(31,78,61,0.16),transparent_60%)]" />
      <Icon className="w-8 h-8 stroke-[1.5] relative z-10" />
    </div>
  );
}
