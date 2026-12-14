import { useState } from "react";
import { Play, ExternalLink, X, ShieldCheck, ChevronDown, ChevronUp } from "lucide-react";
import type { FollowAlongVideo, VideoCategory } from "../types/wellness";
import { FOLLOW_ALONG_VIDEOS } from "../data/growthData";

const VIDEO_CATEGORIES: Array<"All" | VideoCategory> = [
  "All",
  "Meditation",
  "Yoga",
  "Confidence & Personality",
  "Communication & English",
  "Self-Defence",
];

export function VideosView() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | VideoCategory>("All");
  const [activeVideo, setActiveVideo] = useState<FollowAlongVideo | null>(null);
  const [expandedStepsId, setExpandedStepsId] = useState<string | null>(null);

  const filtered =
    selectedCategory === "All"
      ? FOLLOW_ALONG_VIDEOS
      : FOLLOW_ALONG_VIDEOS.filter((v) => v.category === selectedCategory);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-display font-medium text-[#18211D]">
          Follow-Along Video Library
        </h2>
        <p className="text-sm text-[#5B6761]">
          Curated YouTube sessions for meditation, yoga, confidence, English fluency, and self-defence.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {VIDEO_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? "bg-[#1F4E3D] text-white"
                  : "bg-white border border-[#E1E6E1] text-[#334039] hover:bg-[#F0F4F0]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((video) => {
          const hasSteps = Boolean(video.keySteps && video.keySteps.length > 0);
          const stepsExpanded = expandedStepsId === video.id;

          return (
            <div
              key={video.id}
              className="bg-white rounded-2xl border border-[#E1E6E1] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#5B6761] tabular-nums">
                  {video.category} · {video.duration} · {video.creator}
                </p>
                <h3 className="text-base font-medium text-[#18211D] leading-snug">
                  {video.title}
                </h3>
                <p className="text-xs text-[#49554F] leading-relaxed">
                  {video.summary}
                </p>

                {hasSteps && (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedStepsId(stepsExpanded ? null : video.id)
                      }
                      className="min-h-[36px] text-xs font-medium text-[#1F4E3D] inline-flex items-center gap-1.5 hover:underline"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>
                        {stepsExpanded ? "Hide technique steps" : "View key technique steps"}
                      </span>
                      {stepsExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {stepsExpanded && video.keySteps && (
                      <ol className="mt-2 space-y-1.5 pl-4 list-decimal text-xs text-[#334039] leading-relaxed bg-[#F7F9F7] p-3 rounded-xl border border-[#E5EBE5]">
                        {video.keySteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-[#F0F3F0]">
                {video.youtubeId ? (
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#193F31] transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Watch Video</span>
                  </button>
                ) : (
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#193F31] transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Watch Tutorials on YouTube</span>
                  </a>
                )}

                <a
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DCE3DC] text-xs font-medium text-[#334039] inline-flex items-center justify-center gap-1.5 hover:bg-[#F5F7F5] transition-colors whitespace-nowrap"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Embedded YouTube Player Modal */}
      {activeVideo && activeVideo.youtubeId && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18211D]/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div className="w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl border border-[#E1E6E1] overflow-hidden shadow-xl">
            <div className="px-5 py-4 border-b border-[#EEF2EE] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-[#5B6761] truncate">
                  {activeVideo.category} · {activeVideo.creator}
                </p>
                <h3 className="text-base font-display font-medium text-[#18211D] truncate">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#5B6761] hover:bg-[#F1F4F1]"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-[#18211D]">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="p-4 flex items-center justify-between gap-3 bg-[#FAFBF9]">
              <p className="text-xs text-[#5B6761]">
                If video playback is restricted by the creator, open directly on YouTube.
              </p>
              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>Open YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
