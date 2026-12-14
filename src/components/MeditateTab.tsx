import { useState } from "react";
import {
  Heart,
  Play,
  Plus,
  LayoutGrid,
  Table as TableIcon,
  X,
  Headphones,
  Youtube,
  BookOpen,
  Brain,
} from "lucide-react";
import type {
  BrainGameScores,
  MeditateSubTab,
  Meditation,
  MeditationCategory,
} from "../types/wellness";
import { MediaArtwork } from "./MediaArtwork";
import { VideosView } from "./VideosView";
import { BooksView } from "./BooksView";
import { BrainGamesView } from "./BrainGamesView";

interface MeditateTabProps {
  activeSubTab: MeditateSubTab;
  onChangeSubTab: (sub: MeditateSubTab) => void;
  meditations: Meditation[];
  favoriteMeditationIds: string[];
  savedBookIds: string[];
  finishedBookIds: string[];
  gameScores: BrainGameScores;
  onSelectMeditation: (meditation: Meditation) => void;
  onToggleFavoriteMeditation: (id: string) => void;
  onAddMeditation: (item: {
    title: string;
    category: MeditationCategory;
    durationMinutes: number;
    coverImage: string;
    audioFile: string;
    description: string;
  }) => void;
  onToggleSavedBook: (id: string) => void;
  onToggleFinishedBook: (id: string) => void;
  onUpdateGameScore: (key: keyof BrainGameScores, value: number) => void;
}

const CATEGORIES: Array<"All" | MeditationCategory> = [
  "All",
  "Morning",
  "Breathwork",
  "Stress Relief",
  "Focus",
  "Sleep",
];

const SUB_TABS: Array<{
  id: MeditateSubTab;
  label: string;
  icon: typeof Headphones;
}> = [
  { id: "audio", label: "Audio", icon: Headphones },
  { id: "videos", label: "Videos", icon: Youtube },
  { id: "books", label: "Free Books", icon: BookOpen },
  { id: "games", label: "Brain Games", icon: Brain },
];

export function MeditateTab({
  activeSubTab,
  onChangeSubTab,
  meditations,
  favoriteMeditationIds,
  savedBookIds,
  finishedBookIds,
  gameScores,
  onSelectMeditation,
  onToggleFavoriteMeditation,
  onAddMeditation,
  onToggleSavedBook,
  onToggleFinishedBook,
  onUpdateGameScore,
}: MeditateTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | MeditationCategory
  >("All");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [showAddSheet, setShowAddSheet] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<MeditationCategory>("Breathwork");
  const [durationMinutes, setDurationMinutes] = useState(8);
  const [audioFile, setAudioFile] = useState("audio/custom-evening-calm.wav");
  const [description, setDescription] = useState("");

  const filtered =
    selectedCategory === "All"
      ? meditations
      : meditations.filter((m) => m.category === selectedCategory);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onAddMeditation({
      title,
      category,
      durationMinutes,
      coverImage: "",
      audioFile,
      description,
    });
    setTitle("");
    setDescription("");
    setShowAddSheet(false);
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation between Audio, YouTube Videos, Free Books, and Brain Games */}
      <div className="flex items-center gap-1.5 p-1.5 bg-[#EAEFEA] rounded-2xl overflow-x-auto">
        {SUB_TABS.map((sub) => {
          const Icon = sub.icon;
          const active = activeSubTab === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              onClick={() => onChangeSubTab(sub.id)}
              className={`flex-1 min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? "bg-white text-[#18211D] shadow-sm"
                  : "text-[#5B6761] hover:text-[#18211D]"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{sub.label}</span>
            </button>
          );
        })}
      </div>

      {activeSubTab === "videos" && <VideosView />}

      {activeSubTab === "books" && (
        <BooksView
          savedBookIds={savedBookIds}
          finishedBookIds={finishedBookIds}
          onToggleSavedBook={onToggleSavedBook}
          onToggleFinishedBook={onToggleFinishedBook}
        />
      )}

      {activeSubTab === "games" && (
        <BrainGamesView scores={gameScores} onUpdateScore={onUpdateGameScore} />
      )}

      {activeSubTab === "audio" && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-display font-medium text-[#18211D]">
                Guided Audio Meditations
              </h1>
              <p className="text-sm text-[#5B6761]">
                Guided breathing, monsoon sleep sounds, and calm focus tracks.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <div className="flex items-center p-1 bg-[#EAEFEA] rounded-xl">
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    viewMode === "cards"
                      ? "bg-white text-[#18211D] shadow-sm"
                      : "text-[#5B6761] hover:text-[#18211D]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    viewMode === "table"
                      ? "bg-white text-[#18211D] shadow-sm"
                      : "text-[#5B6761] hover:text-[#18211D]"
                  }`}
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>Table</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowAddSheet(true)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#193F31] transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {CATEGORIES.map((cat) => {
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

          {viewMode === "cards" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((med) => {
                const isFav = favoriteMeditationIds.includes(med.id);
                return (
                  <div
                    key={med.id}
                    className="bg-white rounded-2xl border border-[#E1E6E1] overflow-hidden flex flex-col"
                  >
                    <div className="relative h-44">
                      <MediaArtwork
                        src={med.coverImage}
                        alt={med.title}
                        category={med.category}
                        className="w-full h-full"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleFavoriteMeditation(med.id)}
                        aria-label={
                          isFav ? "Unsave meditation" : "Save meditation"
                        }
                        className="absolute top-3 right-3 min-h-[40px] min-w-[40px] rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1F4E3D] hover:bg-white transition-colors"
                      >
                        <Heart
                          className={`w-4 h-4 ${isFav ? "fill-[#1F4E3D]" : ""}`}
                        />
                      </button>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#5B6761] tabular-nums">
                          {med.category} · {med.duration}
                        </p>
                        <h2 className="text-base font-medium text-[#18211D] mt-1">
                          {med.title}
                        </h2>
                        <p className="text-xs text-[#49554F] mt-1.5 leading-relaxed">
                          {med.description}
                        </p>
                        <p className="text-[11px] text-[#6B7770] mt-2 truncate">
                          {med.audioFile}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectMeditation(med)}
                        className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#193F31] transition-colors whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Play Audio</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E1E6E1] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[720px]">
                  <thead>
                    <tr className="border-b border-[#E1E6E1] bg-[#F7F9F7] text-xs font-medium text-[#5B6761]">
                      <th className="py-3 px-4">Cover</th>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-4">Audio File</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4 text-right">Play</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF2EE] text-sm">
                    {filtered.map((med) => (
                      <tr key={med.id} className="hover:bg-[#FAFBF9]">
                        <td className="py-3 px-4">
                          <MediaArtwork
                            src={med.coverImage}
                            alt={med.title}
                            category={med.category}
                            className="w-12 h-10 rounded-lg"
                          />
                        </td>
                        <td className="py-3 px-4 font-medium text-[#18211D]">
                          {med.title}
                        </td>
                        <td className="py-3 px-4 text-[#49554F] whitespace-nowrap">
                          {med.category}
                        </td>
                        <td className="py-3 px-4 text-[#49554F] tabular-nums whitespace-nowrap">
                          {med.duration}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#5B6761]">
                          {med.audioFile}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#49554F] max-w-xs">
                          {med.description}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectMeditation(med)}
                            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#193F31] whitespace-nowrap"
                          >
                            <Play className="w-3 h-3" />
                            <span>Play</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {showAddSheet && (
            <div
              className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18211D]/45 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label="Add meditation"
            >
              <form
                onSubmit={handleCreate}
                className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E1E6E1] p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-display font-medium text-[#18211D]">
                    Add Meditation Session
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAddSheet(false)}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[#5B6761] hover:bg-[#F1F4F1]"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#49554F] mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g., Afternoon Pranayama Pause"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#49554F] mb-1">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) =>
                          setCategory(e.target.value as MeditationCategory)
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-[#D8E0D8] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                      >
                        {CATEGORIES.filter((c) => c !== "All").map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#49554F] mb-1">
                        Duration (min)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={durationMinutes}
                        onChange={(e) =>
                          setDurationMinutes(Number(e.target.value))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E0D8] text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#49554F] mb-1">
                      Audio File
                    </label>
                    <input
                      type="text"
                      value={audioFile}
                      onChange={(e) => setAudioFile(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#49554F] mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what this session helps with..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-xl bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#193F31] transition-colors"
                >
                  Save Meditation
                </button>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  );
}
