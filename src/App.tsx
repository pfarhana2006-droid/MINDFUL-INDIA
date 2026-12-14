import { useState } from "react";
import {
  Home,
  Headphones,
  MessageCircleHeart,
  Stethoscope,
  User,
} from "lucide-react";
import type { MeditateSubTab, Meditation, TabId } from "./types/wellness";
import { useWellnessStore } from "./hooks/useWellnessStore";
import { HomeTab } from "./components/HomeTab";
import { MeditateTab } from "./components/MeditateTab";
import { CoachTab } from "./components/CoachTab";
import { DoctorsTab } from "./components/DoctorsTab";
import { ProfileTab } from "./components/ProfileTab";
import { MeditationPlayerSheet } from "./components/MeditationPlayerSheet";
import { MediaArtwork } from "./components/MediaArtwork";
import { MindfulIndiaLogo } from "./components/MindfulIndiaLogo";

const NAV_TABS: Array<{
  id: TabId;
  label: string;
  icon: typeof Home;
}> = [
  { id: "home", label: "Home", icon: Home },
  { id: "meditate", label: "Meditate", icon: Headphones },
  { id: "coach", label: "AI Coach", icon: MessageCircleHeart },
  { id: "doctors", label: "Doctors", icon: Stethoscope },
  { id: "profile", label: "Profile", icon: User },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [meditateSubTab, setMeditateSubTab] = useState<MeditateSubTab>("audio");
  const [activeMeditation, setActiveMeditation] = useState<Meditation | null>(
    null
  );

  const {
    meditations,
    doctors,
    affirmations,
    userProfile,
    setUserProfile,
    completedAffirmationIds,
    favoriteMeditationIds,
    coachMessages,
    todayMood,
    mindfulMinutes,
    bookedAppointments,
    habits,
    savedBookIds,
    finishedBookIds,
    gameScores,
    toggleFavoriteMeditation,
    toggleAffirmationDone,
    addAffirmation,
    addMeditation,
    logMindfulMinutes,
    setTodayMood,
    addCoachMessage,
    resetCoachChat,
    bookAppointment,
    addDoctor,
    deleteDoctor,
    toggleHabitDate,
    addHabit,
    deleteHabit,
    toggleSavedBook,
    toggleFinishedBook,
    updateGameScore,
  } = useWellnessStore();

  const handleOpenGrowthSection = (subTab: MeditateSubTab) => {
    setMeditateSubTab(subTab);
    setActiveTab("meditate");
  };

  return (
    <div className="min-h-dvh bg-[#F6F7F5] text-[#18211D] flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-[#E1E6E1] px-4 py-6 justify-between">
        <div className="space-y-8">
          <div className="px-2">
            <MindfulIndiaLogo size="md" />
          </div>

          <nav className="space-y-1.5" aria-label="Main navigation">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#1F4E3D] text-white"
                      : "text-[#49554F] hover:bg-[#F2F5F2] hover:text-[#18211D]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#F5F7F5] transition-colors text-left"
        >
          <MediaArtwork
            src={userProfile.photo}
            alt={userProfile.name || "Your Profile"}
            variant="avatar"
            initials={userProfile.name || "M"}
            className="w-10 h-10 rounded-xl text-xs shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#18211D] truncate">
              {userProfile.name || "Set Your Name"}
            </p>
            <p className="text-xs text-[#5B6761] truncate">
              Tele MANAS: 14416
            </p>
          </div>
        </button>
      </aside>

      {/* Mobile Compact Top Bar (<= 54px) */}
      <header className="lg:hidden sticky top-0 z-30 h-[52px] bg-[#F6F7F5]/90 backdrop-blur-md border-b border-[#E1E6E1] px-4 flex items-center justify-between gap-4">
        <MindfulIndiaLogo size="sm" />

        <span className="text-xs font-medium text-[#5B6761] truncate">
          {NAV_TABS.find((t) => t.id === activeTab)?.label}
        </span>

        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          aria-label="Open profile"
          className="min-h-[40px] min-w-[40px] flex items-center justify-end"
        >
          <MediaArtwork
            src={userProfile.photo}
            alt={userProfile.name || "Your Profile"}
            variant="avatar"
            initials={userProfile.name || "M"}
            className="w-8 h-8 rounded-full text-xs"
          />
        </button>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
          {activeTab === "home" && (
            <HomeTab
              userProfile={userProfile}
              affirmations={affirmations}
              completedAffirmationIds={completedAffirmationIds}
              meditations={meditations}
              favoriteMeditationIds={favoriteMeditationIds}
              todayMood={todayMood}
              mindfulMinutes={mindfulMinutes}
              habits={habits}
              onToggleAffirmationDone={toggleAffirmationDone}
              onAddAffirmation={addAffirmation}
              onSelectMeditation={setActiveMeditation}
              onToggleFavoriteMeditation={toggleFavoriteMeditation}
              onSetMood={setTodayMood}
              onNavigateTab={setActiveTab}
              onOpenGrowthSection={handleOpenGrowthSection}
              onUpdateProfile={setUserProfile}
              onToggleHabitDate={toggleHabitDate}
              onAddHabit={addHabit}
              onDeleteHabit={deleteHabit}
            />
          )}

          {activeTab === "meditate" && (
            <MeditateTab
              activeSubTab={meditateSubTab}
              onChangeSubTab={setMeditateSubTab}
              meditations={meditations}
              favoriteMeditationIds={favoriteMeditationIds}
              savedBookIds={savedBookIds}
              finishedBookIds={finishedBookIds}
              gameScores={gameScores}
              onSelectMeditation={setActiveMeditation}
              onToggleFavoriteMeditation={toggleFavoriteMeditation}
              onAddMeditation={addMeditation}
              onToggleSavedBook={toggleSavedBook}
              onToggleFinishedBook={toggleFinishedBook}
              onUpdateGameScore={updateGameScore}
            />
          )}

          {activeTab === "coach" && (
            <CoachTab
              messages={coachMessages}
              userGoal={userProfile.personalGoal}
              todayMood={todayMood}
              onAddMessage={addCoachMessage}
              onResetChat={resetCoachChat}
            />
          )}

          {activeTab === "doctors" && (
            <DoctorsTab
              doctors={doctors}
              bookedAppointments={bookedAppointments}
              onBookAppointment={bookAppointment}
              onAddDoctor={addDoctor}
              onDeleteDoctor={deleteDoctor}
            />
          )}

          {activeTab === "profile" && (
            <ProfileTab
              userProfile={userProfile}
              onUpdateProfile={setUserProfile}
              affirmations={affirmations}
              meditations={meditations}
              doctors={doctors}
              bookedAppointments={bookedAppointments}
              onAddAffirmation={addAffirmation}
            />
          )}
        </div>
      </main>

      {/* Mobile Fixed 5-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E1E6E1] pb-safe"
      >
        <div className="grid grid-cols-5 h-16 max-w-xl mx-auto">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? "text-[#1F4E3D]" : "text-[#68756E] hover:text-[#18211D]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? "stroke-[2.2]" : "stroke-[1.7]"}`}
                />
                <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Meditation Audio Player Bottom Sheet */}
      <MeditationPlayerSheet
        meditation={activeMeditation}
        onClose={() => setActiveMeditation(null)}
        onComplete={(mins) => logMindfulMinutes(mins)}
      />
    </div>
  );
}
