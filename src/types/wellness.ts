export type TabId = "home" | "meditate" | "coach" | "doctors" | "profile";

export type MeditateSubTab = "audio" | "videos" | "books" | "games";

export type MeditationCategory =
  | "Morning"
  | "Breathwork"
  | "Stress Relief"
  | "Focus"
  | "Sleep";

export type SoundProfile = "tanpura" | "rain" | "bowl" | "breath" | "flute";

export interface Meditation {
  id: string;
  title: string;
  category: MeditationCategory;
  duration: string;
  durationSeconds: number;
  coverImage: string;
  audioFile: string;
  soundProfile: SoundProfile;
  description: string;
}

export interface Doctor {
  id: string;
  doctorName: string;
  specialty: string;
  languages: string[];
  experience: string;
  availability: string;
  photo: string;
  bookingLink: string;
  verified: boolean;
  city: string;
  feeInr: number;
  registration: string;
}

export interface DailyAffirmation {
  id: string;
  quote: string;
  smallAction: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  photo: string;
  personalGoal: string;
  emergencyContact: string;
}

export interface CoachMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface MoodCheckIn {
  date: string; // YYYY-MM-DD
  mood: "Calm" | "Grateful" | "Tired" | "Anxious" | "Overwhelmed";
}

export type HabitCategory =
  | "Mindfulness"
  | "Movement"
  | "Learning"
  | "Communication"
  | "Sleep";

export interface Habit {
  id: string;
  title: string;
  category: HabitCategory;
  completedDates: string[]; // YYYY-MM-DD
}

export type VideoCategory =
  | "Meditation"
  | "Yoga"
  | "Confidence & Personality"
  | "Communication & English"
  | "Self-Defence";

export interface FollowAlongVideo {
  id: string;
  title: string;
  creator: string;
  category: VideoCategory;
  duration: string;
  youtubeId?: string;
  youtubeUrl: string;
  summary: string;
  keySteps?: string[];
}

export interface FreeBook {
  id: string;
  title: string;
  author: string;
  topic: string;
  readTime: string;
  summary: string;
  takeaway: string;
  sourceName: string;
  readUrl: string;
}

export interface BrainGameScores {
  memoryBestLevel: number;
  stroopBestScore: number;
  mathBestScore: number;
  sequenceBestStreak: number;
}
