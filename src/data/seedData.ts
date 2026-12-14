import type {
  DailyAffirmation,
  Doctor,
  Meditation,
  UserProfile,
} from "../types/wellness";

export const INITIAL_MEDITATIONS: Meditation[] = [
  {
    id: "med-1",
    title: "Dawn Over Backwaters",
    category: "Morning",
    duration: "8 min",
    durationSeconds: 480,
    coverImage: "/src/assets/images/meditation_morning_calm_1797232237274.jpg",
    audioFile: "audio/dawn-tanpura-calm.wav",
    soundProfile: "tanpura",
    description:
      "Begin the day with steady nasal breathing and a gentle grounding tanpura drone before checking messages.",
  },
  {
    id: "med-2",
    title: "Western Ghats Monsoon Sleep",
    category: "Sleep",
    duration: "15 min",
    durationSeconds: 900,
    coverImage: "/src/assets/images/meditation_monsoon_sleep_1797232238646.jpg",
    audioFile: "audio/monsoon-veranda-rain.wav",
    soundProfile: "rain",
    description:
      "Unwind after a long workday with soft evening rain textures and a slow body scan from forehead to toes.",
  },
  {
    id: "med-3",
    title: "Nadi Shodhana Courtyard",
    category: "Breathwork",
    duration: "6 min",
    durationSeconds: 360,
    coverImage: "/src/assets/images/meditation_breath_focus_1797232237090.jpg",
    audioFile: "audio/nadi-shodhana-chime.wav",
    soundProfile: "breath",
    description:
      "Balanced alternate-nostril rhythm designed to quiet mental chatter between meetings or study blocks.",
  },
  {
    id: "med-4",
    title: "Singing Bowl Reset",
    category: "Stress Relief",
    duration: "10 min",
    durationSeconds: 600,
    coverImage: "",
    audioFile: "audio/himalayan-bowl-resonance.wav",
    soundProfile: "bowl",
    description:
      "Release shoulder and jaw tension with resonant Himalayan bronze bowl overtones and extended exhalations.",
  },
  {
    id: "med-5",
    title: "Deep Work Bansuri Drift",
    category: "Focus",
    duration: "12 min",
    durationSeconds: 720,
    coverImage: "",
    audioFile: "audio/bansuri-focus-pad.wav",
    soundProfile: "flute",
    description:
      "Warm harmonic drone crafted to help students and professionals settle into single-task concentration.",
  },
  {
    id: "med-6",
    title: "Evening Commute Decompression",
    category: "Stress Relief",
    duration: "7 min",
    durationSeconds: 420,
    coverImage: "",
    audioFile: "audio/evening-rain-grounding.wav",
    soundProfile: "rain",
    description:
      "Leave traffic, deadlines, and notifications at the door with a structured 4-7-8 exhale cadence.",
  },
];

export const INITIAL_DOCTORS: Doctor[] = [];

export const INITIAL_AFFIRMATIONS: DailyAffirmation[] = [
  {
    id: "aff-1",
    quote: "I do not have to carry tomorrow's worries in today's hands.",
    smallAction: "Step away from your screen for 3 minutes and drink a full glass of water slowly.",
  },
  {
    id: "aff-2",
    quote: "Progress can be quiet, steady, and unhurried.",
    smallAction: "Write down one single task that truly matters today and leave the rest for later.",
  },
  {
    id: "aff-3",
    quote: "My worth is not measured by how much I produce before evening.",
    smallAction: "Drop your shoulders, unclench your jaw, and take 5 slow exhalations.",
  },
  {
    id: "aff-4",
    quote: "Rest is part of my rhythm, not a reward I have to earn.",
    smallAction: "Put your phone across the room 20 minutes before you plan to sleep tonight.",
  },
  {
    id: "aff-5",
    quote: "I can set kind boundaries while still caring deeply about the people I love.",
    smallAction: "Send a brief, honest message saying when you will be available to reply.",
  },
  {
    id: "aff-6",
    quote: "Even five calm minutes can shift the course of my afternoon.",
    smallAction: "Look out a window at the farthest tree or sky you can see for 60 seconds.",
  },
];

export const INITIAL_USER_PROFILE: UserProfile = {
  id: "user-1",
  name: "",
  email: "",
  photo: "",
  personalGoal: "Build a calm daily rhythm for mental clarity and steady self-growth.",
  emergencyContact: "",
};

export const INDIA_HELPLINES = [
  {
    name: "Tele MANAS (Govt. of India)",
    number: "14416",
    altNumber: "1-800-891-4416",
    hours: "24×7 · 20+ Indian languages",
  },
  {
    name: "Kiran Mental Health Helpline",
    number: "1800-599-0019",
    altNumber: "",
    hours: "24×7 · Multilingual toll-free",
  },
  {
    name: "Vandrevala Foundation",
    number: "+91 9999 666 555",
    altNumber: "",
    hours: "24×7 · Call & WhatsApp",
  },
];
