import { useState } from "react";
import {
  Check,
  ChevronRight,
  Heart,
  Play,
  Plus,
  RefreshCw,
  Stethoscope,
  MessageCircleHeart,
  Youtube,
  BookOpen,
  Brain,
} from "lucide-react";
import type {
  DailyAffirmation,
  Habit,
  HabitCategory,
  MeditateSubTab,
  Meditation,
  MoodCheckIn,
  TabId,
  UserProfile,
} from "../types/wellness";
import { MediaArtwork } from "./MediaArtwork";
import { HabitTrackerSection } from "./HabitTrackerSection";

interface HomeTabProps {
  userProfile: UserProfile;
  affirmations: DailyAffirmation[];
  completedAffirmationIds: string[];
  meditations: Meditation[];
  favoriteMeditationIds: string[];
  todayMood: MoodCheckIn["mood"] | null;
  mindfulMinutes: number;
  habits: Habit[];
  onToggleAffirmationDone: (id: string) => void;
  onAddAffirmation: (quote: string, smallAction: string) => void;
  onSelectMeditation: (meditation: Meditation) => void;
  onToggleFavoriteMeditation: (id: string) => void;
  onSetMood: (mood: MoodCheckIn["mood"]) => void;
  onNavigateTab: (tab: TabId) => void;
  onOpenGrowthSection: (subTab: MeditateSubTab) => void;
  onUpdateProfile: (next: UserProfile) => void;
  onToggleHabitDate: (habitId: string, dateStr: string) => void;
  onAddHabit: (title: string, category: HabitCategory) => void;
  onDeleteHabit: (habitId: string) => void;
}

const MOODS: MoodCheckIn["mood"][] = [
  "Calm",
  "Grateful",
  "Tired",
  "Anxious",
  "Overwhelmed",
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function HomeTab({
  userProfile,
  affirmations,
  completedAffirmationIds,
  meditations,
  favoriteMeditationIds,
  todayMood,
  mindfulMinutes,
  habits,
  onToggleAffirmationDone,
  onAddAffirmation,
  onSelectMeditation,
  onToggleFavoriteMeditation,
  onSetMood,
  onNavigateTab,
  onOpenGrowthSection,
  onUpdateProfile,
  onToggleHabitDate,
  onAddHabit,
  onDeleteHabit,
}: HomeTabProps) {
  const [affirmationIndex, setAffirmationIndex] = useState(0);
  const [showNewAffirmationForm, setShowNewAffirmationForm] = useState(false);
  const [newQuote, setNewQuote] = useState("");
  const [newAction, setNewAction] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [goalInput, setGoalInput] = useState("");

  const activeAffirmation =
    affirmations[affirmationIndex % Math.max(1, affirmations.length)] ??
    affirmations[0];
  const isAffirmationDone = activeAffirmation
    ? completedAffirmationIds.includes(activeAffirmation.id)
    : false;

  const hasName = Boolean(userProfile.name.trim());
  const firstName = userProfile.name.trim().split(" ")[0] || "";
  const featuredMeditations = meditations.slice(0, 3);

  const handleFrontNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onUpdateProfile({
      ...userProfile,
      name: nameInput.trim(),
      personalGoal: goalInput.trim() || userProfile.personalGoal,
    });
    setNameInput("");
    setGoalInput("");
  };

  const handleSaveAffirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuote.trim() || !newAction.trim()) return;
    onAddAffirmation(newQuote, newAction);
    setNewQuote("");
    setNewAction("");
    setAffirmationIndex(0);
    setShowNewAffirmationForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Greeting & Quiet Summary */}
      <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs text-[#5B6761]">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-medium text-[#18211D] tracking-tight text-balance">
            {hasName ? `${getGreeting()}, ${firstName}` : `${getGreeting()}, Welcome`}
          </h1>
          <p className="text-sm text-[#49554F] max-w-xl leading-relaxed">
            {userProfile.personalGoal}
          </p>
        </div>

        <div className="flex items-center gap-6 py-3 px-4 bg-white rounded-2xl border border-[#E1E6E1] self-start md:self-auto">
          <div>
            <p className="text-xs text-[#5B6761]">Mindful minutes</p>
            <p className="text-xl font-semibold text-[#18211D] tabular-nums">
              {mindfulMinutes} min
            </p>
          </div>
          <div className="h-8 w-px bg-[#E1E6E1]" />
          <div>
            <p className="text-xs text-[#5B6761]">Actions done</p>
            <p className="text-xl font-semibold text-[#18211D] tabular-nums">
              {completedAffirmationIds.length}
            </p>
          </div>
        </div>
      </section>

      {/* Inline Front-Page Name Entry when user hasn't entered their name yet */}
      {!hasName && (
        <form
          onSubmit={handleFrontNameSubmit}
          className="bg-white rounded-3xl border border-[#D4E0D5] p-5 sm:p-6 space-y-3.5"
        >
          <div>
            <h2 className="text-base font-display font-medium text-[#18211D]">
              Personalize your space
            </h2>
            <p className="text-xs text-[#5B6761] mt-0.5">
              Enter your name so it greets you right here in front and stays saved in your profile.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              required
              maxLength={60}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name"
              className="sm:col-span-5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
            />
            <input
              type="text"
              maxLength={140}
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder="Your wellness goal (optional)"
              className="sm:col-span-5 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
            />
            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31] transition-colors whitespace-nowrap"
            >
              Continue
            </button>
          </div>
        </form>
      )}

      {/* Main 2-column grid on desktop, single calm column on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Focal Anchor: Daily Affirmation + Small Action */}
        <section className="lg:col-span-7 bg-[#1F4E3D] text-white rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-white/80">
              Daily Affirmation · {affirmationIndex + 1} of {affirmations.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setAffirmationIndex((prev) => (prev + 1) % affirmations.length)
                }
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-white/85 hover:bg-white/10 transition-colors"
                aria-label="Next daily affirmation"
                title="Next reflection"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowNewAffirmationForm((v) => !v)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-white/85 hover:bg-white/10 transition-colors"
                aria-label="Add custom affirmation"
                title="Add affirmation"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {activeAffirmation && (
            <>
              <blockquote className="font-display text-xl sm:text-2xl leading-snug text-balance">
                “{activeAffirmation.quote}”
              </blockquote>

              <div className="pt-4 border-t border-white/15 space-y-3">
                <div>
                  <p className="text-xs text-white/75">Small action for today</p>
                  <p className="text-sm sm:text-base text-white/95 mt-1 leading-relaxed">
                    {activeAffirmation.smallAction}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleAffirmationDone(activeAffirmation.id)}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                    isAffirmationDone
                      ? "bg-white text-[#1F4E3D]"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {isAffirmationDone ? "Action Completed" : "Mark Action Done"}
                  </span>
                </button>
              </div>
            </>
          )}

          {showNewAffirmationForm && (
            <form
              onSubmit={handleSaveAffirmation}
              className="pt-4 border-t border-white/15 space-y-3"
            >
              <input
                type="text"
                value={newQuote}
                onChange={(e) => setNewQuote(e.target.value)}
                placeholder="Write a calm affirmation quote..."
                maxLength={180}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <input
                type="text"
                value={newAction}
                onChange={(e) => setNewAction(e.target.value)}
                placeholder="One small realistic action..."
                maxLength={180}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <div className="flex items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowNewAffirmationForm(false)}
                  className="min-h-[40px] px-3 py-1.5 text-xs text-white/80 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-white text-[#1F4E3D] text-xs font-semibold hover:bg-[#EFF3EF]"
                >
                  Save Affirmation
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Right Column: Mood Check-in + Direct Care Pathways */}
        <div className="lg:col-span-5 space-y-4">
          <section className="bg-white rounded-3xl border border-[#E1E6E1] p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-display font-medium text-[#18211D]">
                How are you arriving today?
              </h2>
              {todayMood && (
                <span className="text-xs text-[#1F4E3D] font-medium">
                  Checked in · {todayMood}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {MOODS.map((mood) => {
                const active = todayMood === mood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => onSetMood(mood)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? "bg-[#1F4E3D] text-white"
                        : "bg-[#F3F5F3] text-[#334039] hover:bg-[#E7ECE7]"
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-[#E1E6E1] divide-y divide-[#EEF2EE]">
            <button
              type="button"
              onClick={() => onNavigateTab("coach")}
              className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAF8] transition-colors rounded-t-3xl"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#ECF2ED] text-[#1F4E3D] flex items-center justify-center shrink-0">
                  <MessageCircleHeart className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#18211D] truncate">
                    Talk to Mindful India AI Coach
                  </p>
                  <p className="text-xs text-[#5B6761] truncate">
                    Quiet reflection in English or Hinglish
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#5B6761] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab("doctors")}
              className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAF8] transition-colors rounded-b-3xl"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#ECF2ED] text-[#1F4E3D] flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#18211D] truncate">
                    Consult a Verified Specialist
                  </p>
                  <p className="text-xs text-[#5B6761] truncate">
                    RCI &amp; NMC verified therapists across India
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#5B6761] shrink-0" />
            </button>
          </section>
        </div>
      </div>

      {/* Daily Habit Tracker */}
      <HabitTrackerSection
        habits={habits}
        onToggleHabitDate={onToggleHabitDate}
        onAddHabit={onAddHabit}
        onDeleteHabit={onDeleteHabit}
      />

      {/* Self-Improvement Studio Launchers */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onOpenGrowthSection("videos")}
          className="bg-white rounded-2xl border border-[#E1E6E1] p-4 text-left hover:bg-[#F7F9F7] transition-colors flex items-start gap-3.5"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ECF2ED] text-[#1F4E3D] flex items-center justify-center shrink-0">
            <Youtube className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#18211D]">
              Follow-Along Videos
            </p>
            <p className="text-xs text-[#5B6761] mt-0.5 leading-snug">
              Yoga, meditation, confidence, English &amp; self-defence
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenGrowthSection("books")}
          className="bg-white rounded-2xl border border-[#E1E6E1] p-4 text-left hover:bg-[#F7F9F7] transition-colors flex items-start gap-3.5"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ECF2ED] text-[#1F4E3D] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#18211D]">
              Free Good Books
            </p>
            <p className="text-xs text-[#5B6761] mt-0.5 leading-snug">
              Classics on stoicism, focus &amp; public speaking
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenGrowthSection("games")}
          className="bg-white rounded-2xl border border-[#E1E6E1] p-4 text-left hover:bg-[#F7F9F7] transition-colors flex items-start gap-3.5"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ECF2ED] text-[#1F4E3D] flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#18211D]">
              Mind &amp; Brain Games
            </p>
            <p className="text-xs text-[#5B6761] mt-0.5 leading-snug">
              Memory grid, color focus, mental math &amp; patterns
            </p>
          </div>
        </button>
      </section>

      {/* Recommended Guided Meditations */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-display font-medium text-[#18211D]">
            Recommended for right now
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab("meditate")}
            className="min-h-[44px] px-2 text-xs font-medium text-[#1F4E3D] hover:underline whitespace-nowrap"
          >
            View all sessions
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredMeditations.map((med) => {
            const isFav = favoriteMeditationIds.includes(med.id);
            return (
              <div
                key={med.id}
                className="bg-white rounded-2xl border border-[#E1E6E1] overflow-hidden flex flex-col"
              >
                <div className="relative h-40">
                  <MediaArtwork
                    src={med.coverImage}
                    alt={med.title}
                    category={med.category}
                    className="w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => onToggleFavoriteMeditation(med.id)}
                    aria-label={isFav ? "Remove from saved" : "Save meditation"}
                    className="absolute top-2.5 right-2.5 min-h-[40px] min-w-[40px] rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1F4E3D] hover:bg-white transition-colors"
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
                    <h3 className="text-base font-medium text-[#18211D] mt-1">
                      {med.title}
                    </h3>
                    <p className="text-xs text-[#5B6761] mt-1.5 line-clamp-2 leading-relaxed">
                      {med.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMeditation(med)}
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#F2F5F2] text-[#1F4E3D] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#E5ECE6] transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Begin Session</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
