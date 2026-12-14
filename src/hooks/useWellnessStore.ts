import { useState, useEffect, useCallback } from "react";
import {
  INITIAL_AFFIRMATIONS,
  INITIAL_DOCTORS,
  INITIAL_MEDITATIONS,
  INITIAL_USER_PROFILE,
} from "../data/seedData";
import { INITIAL_HABITS } from "../data/growthData";
import type {
  BrainGameScores,
  CoachMessage,
  DailyAffirmation,
  Doctor,
  Habit,
  HabitCategory,
  Meditation,
  MoodCheckIn,
  UserProfile,
} from "../types/wellness";

const STORAGE_KEYS = {
  meditations: "sama_meditations_v1",
  doctors: "mindful_india_doctors_v2",
  affirmations: "sama_affirmations_v1",
  userProfile: "mindful_india_profile_v2",
  completedAffirmations: "sama_completed_affirmations_v1",
  favoriteMeditations: "sama_favorite_meditations_v1",
  coachMessages: "sama_coach_messages_v1",
  moodCheckIns: "sama_mood_checkins_v1",
  mindfulMinutes: "sama_mindful_minutes_v1",
  bookedAppointments: "sama_booked_appointments_v1",
  habits: "mindful_india_habits_v1",
  savedBooks: "mindful_india_saved_books_v1",
  finishedBooks: "mindful_india_finished_books_v1",
  gameScores: "mindful_india_game_scores_v1",
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export interface BookedAppointment {
  id: string;
  doctorId: string;
  doctorName: string;
  slot: string;
  mode: "Video" | "Audio";
  bookedAt: string;
}

const DEFAULT_COACH_MESSAGES: CoachMessage[] = [
  {
    id: "msg-welcome",
    role: "assistant",
    content:
      "Namaste. I'm your Mindful India wellness companion. Whether you're navigating work pressure, family expectations, or a restless mind tonight, we can take it one quiet step at a time. What's on your mind today?",
    timestamp: new Date().toISOString(),
  },
];

const DEFAULT_GAME_SCORES: BrainGameScores = {
  memoryBestLevel: 0,
  stroopBestScore: 0,
  mathBestScore: 0,
  sequenceBestStreak: 0,
};

export function useWellnessStore() {
  const [meditations, setMeditations] = useState<Meditation[]>(() =>
    readJson(STORAGE_KEYS.meditations, INITIAL_MEDITATIONS)
  );
  const [doctors, setDoctors] = useState<Doctor[]>(() =>
    readJson(STORAGE_KEYS.doctors, INITIAL_DOCTORS)
  );
  const [affirmations, setAffirmations] = useState<DailyAffirmation[]>(() =>
    readJson(STORAGE_KEYS.affirmations, INITIAL_AFFIRMATIONS)
  );
  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    readJson(STORAGE_KEYS.userProfile, INITIAL_USER_PROFILE)
  );
  const [completedAffirmationIds, setCompletedAffirmationIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.completedAffirmations, [])
  );
  const [favoriteMeditationIds, setFavoriteMeditationIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.favoriteMeditations, ["med-1"])
  );
  const [coachMessages, setCoachMessages] = useState<CoachMessage[]>(() =>
    readJson(STORAGE_KEYS.coachMessages, DEFAULT_COACH_MESSAGES)
  );
  const [moodCheckIns, setMoodCheckIns] = useState<MoodCheckIn[]>(() =>
    readJson(STORAGE_KEYS.moodCheckIns, [])
  );
  const [mindfulMinutes, setMindfulMinutes] = useState<number>(() =>
    readJson(STORAGE_KEYS.mindfulMinutes, 24)
  );
  const [bookedAppointments, setBookedAppointments] = useState<BookedAppointment[]>(() =>
    readJson(STORAGE_KEYS.bookedAppointments, [])
  );
  const [habits, setHabits] = useState<Habit[]>(() =>
    readJson(STORAGE_KEYS.habits, INITIAL_HABITS)
  );
  const [savedBookIds, setSavedBookIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.savedBooks, ["book-1", "book-3"])
  );
  const [finishedBookIds, setFinishedBookIds] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.finishedBooks, [])
  );
  const [gameScores, setGameScores] = useState<BrainGameScores>(() =>
    readJson(STORAGE_KEYS.gameScores, DEFAULT_GAME_SCORES)
  );

  useEffect(() => writeJson(STORAGE_KEYS.meditations, meditations), [meditations]);
  useEffect(() => writeJson(STORAGE_KEYS.doctors, doctors), [doctors]);
  useEffect(() => writeJson(STORAGE_KEYS.affirmations, affirmations), [affirmations]);
  useEffect(() => writeJson(STORAGE_KEYS.userProfile, userProfile), [userProfile]);
  useEffect(
    () => writeJson(STORAGE_KEYS.completedAffirmations, completedAffirmationIds),
    [completedAffirmationIds]
  );
  useEffect(
    () => writeJson(STORAGE_KEYS.favoriteMeditations, favoriteMeditationIds),
    [favoriteMeditationIds]
  );
  useEffect(() => writeJson(STORAGE_KEYS.coachMessages, coachMessages), [coachMessages]);
  useEffect(() => writeJson(STORAGE_KEYS.moodCheckIns, moodCheckIns), [moodCheckIns]);
  useEffect(() => writeJson(STORAGE_KEYS.mindfulMinutes, mindfulMinutes), [mindfulMinutes]);
  useEffect(
    () => writeJson(STORAGE_KEYS.bookedAppointments, bookedAppointments),
    [bookedAppointments]
  );
  useEffect(() => writeJson(STORAGE_KEYS.habits, habits), [habits]);
  useEffect(() => writeJson(STORAGE_KEYS.savedBooks, savedBookIds), [savedBookIds]);
  useEffect(() => writeJson(STORAGE_KEYS.finishedBooks, finishedBookIds), [finishedBookIds]);
  useEffect(() => writeJson(STORAGE_KEYS.gameScores, gameScores), [gameScores]);

  const toggleFavoriteMeditation = useCallback((id: string) => {
    setFavoriteMeditationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleAffirmationDone = useCallback((id: string) => {
    setCompletedAffirmationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const addAffirmation = useCallback((quote: string, smallAction: string) => {
    const entry: DailyAffirmation = {
      id: `aff-${Date.now()}`,
      quote: quote.trim(),
      smallAction: smallAction.trim(),
    };
    setAffirmations((prev) => [entry, ...prev]);
  }, []);

  const addMeditation = useCallback(
    (
      item: Omit<
        Meditation,
        "id" | "soundProfile" | "duration" | "durationSeconds"
      > & { durationMinutes: number }
    ) => {
      const mins = Math.max(1, Math.min(90, item.durationMinutes));
      const newMed: Meditation = {
        id: `med-${Date.now()}`,
        title: item.title.trim(),
        category: item.category,
        duration: `${mins} min`,
        durationSeconds: mins * 60,
        coverImage: item.coverImage.trim(),
        audioFile: item.audioFile.trim() || "audio/custom-calm-drone.wav",
        soundProfile:
          item.category === "Sleep"
            ? "rain"
            : item.category === "Breathwork"
              ? "breath"
              : item.category === "Stress Relief"
                ? "bowl"
                : item.category === "Focus"
                  ? "flute"
                  : "tanpura",
        description: item.description.trim(),
      };
      setMeditations((prev) => [newMed, ...prev]);
    },
    []
  );

  const logMindfulMinutes = useCallback((minutes: number) => {
    setMindfulMinutes((prev) => prev + Math.max(1, Math.round(minutes)));
  }, []);

  const setTodayMood = useCallback((mood: MoodCheckIn["mood"]) => {
    const today = new Date().toISOString().slice(0, 10);
    setMoodCheckIns((prev) => {
      const filtered = prev.filter((item) => item.date !== today);
      return [{ date: today, mood }, ...filtered];
    });
  }, []);

  const addCoachMessage = useCallback((msg: CoachMessage) => {
    setCoachMessages((prev) => [...prev, msg]);
  }, []);

  const resetCoachChat = useCallback(() => {
    setCoachMessages(DEFAULT_COACH_MESSAGES);
  }, []);

  const bookAppointment = useCallback(
    (doctor: Doctor, slot: string, mode: "Video" | "Audio") => {
      const booking: BookedAppointment = {
        id: `apt-${Date.now()}`,
        doctorId: doctor.id,
        doctorName: doctor.doctorName,
        slot,
        mode,
        bookedAt: new Date().toISOString(),
      };
      setBookedAppointments((prev) => [booking, ...prev]);
      return booking;
    },
    []
  );

  const addDoctor = useCallback((doc: Omit<Doctor, "id">) => {
    const entry: Doctor = {
      ...doc,
      id: `doc-${Date.now()}`,
    };
    setDoctors((prev) => [entry, ...prev]);
  }, []);

  const deleteDoctor = useCallback((doctorId: string) => {
    setDoctors((prev) => prev.filter((d) => d.id !== doctorId));
  }, []);

  const toggleHabitDate = useCallback((habitId: string, dateStr: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const exists = h.completedDates.includes(dateStr);
        return {
          ...h,
          completedDates: exists
            ? h.completedDates.filter((d) => d !== dateStr)
            : [...h.completedDates, dateStr],
        };
      })
    );
  }, []);

  const addHabit = useCallback((title: string, category: HabitCategory) => {
    const next: Habit = {
      id: `hab-${Date.now()}`,
      title: title.trim(),
      category,
      completedDates: [],
    };
    setHabits((prev) => [next, ...prev]);
  }, []);

  const deleteHabit = useCallback((habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  }, []);

  const toggleSavedBook = useCallback((bookId: string) => {
    setSavedBookIds((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  }, []);

  const toggleFinishedBook = useCallback((bookId: string) => {
    setFinishedBookIds((prev) =>
      prev.includes(bookId) ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    );
  }, []);

  const updateGameScore = useCallback(
    (key: keyof BrainGameScores, value: number) => {
      setGameScores((prev) => ({
        ...prev,
        [key]: Math.max(prev[key], value),
      }));
    },
    []
  );

  const todayDate = new Date().toISOString().slice(0, 10);
  const todayMood = moodCheckIns.find((m) => m.date === todayDate)?.mood ?? null;

  return {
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
  };
}
