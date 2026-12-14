import type {
  FollowAlongVideo,
  FreeBook,
  Habit,
} from "../types/wellness";

const getRecentDate = (daysAgo: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
};

export const INITIAL_HABITS: Habit[] = [
  {
    id: "hab-1",
    title: "10-min morning breathwork",
    category: "Mindfulness",
    completedDates: [getRecentDate(3), getRecentDate(2), getRecentDate(1)],
  },
  {
    id: "hab-2",
    title: "15-min yoga or brisk walk",
    category: "Movement",
    completedDates: [getRecentDate(2), getRecentDate(1)],
  },
  {
    id: "hab-3",
    title: "Read 10 pages of a good book",
    category: "Learning",
    completedDates: [getRecentDate(4), getRecentDate(1)],
  },
  {
    id: "hab-4",
    title: "Speak 5 mins English aloud",
    category: "Communication",
    completedDates: [getRecentDate(2)],
  },
  {
    id: "hab-5",
    title: "No phone 20 mins before sleep",
    category: "Sleep",
    completedDates: [getRecentDate(1)],
  },
];

export const FOLLOW_ALONG_VIDEOS: FollowAlongVideo[] = [
  // Meditation
  {
    id: "vid-med-1",
    title: "Daily Calm: Be Present (10-Minute Guided Meditation)",
    creator: "Calm · Tamara Levitt",
    category: "Meditation",
    duration: "10 min",
    youtubeId: "ZToicYcHIOU",
    youtubeUrl: "https://www.youtube.com/watch?v=ZToicYcHIOU",
    summary:
      "Reconnect with the present moment through gentle breath awareness and non-judgmental observation.",
  },
  {
    id: "vid-med-2",
    title: "10-Minute Guided Mindfulness Meditation for Anxiety",
    creator: "Declutter The Mind",
    category: "Meditation",
    duration: "10 min",
    youtubeId: "O17sE98VTbY",
    youtubeUrl: "https://www.youtube.com/watch?v=O17sE98VTbY",
    summary:
      "Calm voice-only breath guidance designed to quiet racing thoughts during stressful afternoons.",
  },
  {
    id: "vid-med-3",
    title: "10-Minute Meditation for Stress & Muscle Relaxation",
    creator: "Calm Again Counseling",
    category: "Meditation",
    duration: "10 min",
    youtubeId: "vVj_wP5m9xY",
    youtubeUrl: "https://www.youtube.com/watch?v=vVj_wP5m9xY",
    summary:
      "Combines mindful breathing with progressive muscle release for tense shoulders and neck.",
  },

  // Yoga
  {
    id: "vid-yoga-1",
    title: "Morning Yoga for Beginners (Full Body Follow-Along)",
    creator: "Yoga With Adriene",
    category: "Yoga",
    duration: "15 min",
    youtubeId: "2IcWJobNDck",
    youtubeUrl: "https://www.youtube.com/watch?v=2IcWJobNDck",
    summary:
      "Gentle, low-pressure stretches to awaken joints, loosen your spine, and build steady morning energy.",
  },
  {
    id: "vid-yoga-2",
    title: "Wake Up Yoga: 11-Minute Mindful Practice",
    creator: "Yoga With Adriene",
    category: "Yoga",
    duration: "11 min",
    youtubeId: "UEEsdXn8oG8",
    youtubeUrl: "https://www.youtube.com/watch?v=UEEsdXn8oG8",
    summary:
      "Intentional movement paired with calm breathing for clarity before work or classes.",
  },
  {
    id: "vid-yoga-3",
    title: "5-Minute Morning Yoga Quickie",
    creator: "Yoga With Adriene",
    category: "Yoga",
    duration: "5 min",
    youtubeId: "4C-gxOE0j7s",
    youtubeUrl: "https://www.youtube.com/watch?v=4C-gxOE0j7s",
    summary:
      "A crisp 5-minute routine when you are short on time but want to reset posture and focus.",
  },

  // Confidence & Personality
  {
    id: "vid-conf-1",
    title: "Your Body Language May Shape Who You Are",
    creator: "TED · Amy Cuddy",
    category: "Confidence & Personality",
    duration: "21 min",
    youtubeId: "Ks-_Mh1QhMc",
    youtubeUrl: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    summary:
      "Learn how open posture, calm presence, and deliberate body language transform self-confidence before interviews or talks.",
  },
  {
    id: "vid-conf-2",
    title: "How to Be Confident (Even If You're Not)",
    creator: "TEDx · Montana von Fliss",
    category: "Confidence & Personality",
    duration: "14 min",
    youtubeId: "eVFzbxmKNUw",
    youtubeUrl: "https://www.youtube.com/watch?v=eVFzbxmKNUw",
    summary:
      "A practical, repeatable mindset shift for showing up composed even when you feel nervous inside.",
  },

  // Communication & English Fluency
  {
    id: "vid-comm-1",
    title: "How to Speak So That People Want to Listen",
    creator: "TED · Julian Treasure",
    category: "Communication & English",
    duration: "10 min",
    youtubeId: "eIho2S0ZahI",
    youtubeUrl: "https://www.youtube.com/watch?v=eIho2S0ZahI",
    summary:
      "Master vocal warmth, pacing, clarity, and vocal warm-ups to speak English with poise and conviction.",
  },
  {
    id: "vid-comm-2",
    title: "10 Ways to Have a Better Conversation",
    creator: "TED · Celeste Headlee",
    category: "Communication & English",
    duration: "12 min",
    youtubeId: "R1vskiVDwl4",
    youtubeUrl: "https://www.youtube.com/watch?v=R1vskiVDwl4",
    summary:
      "Actionable habits for active listening, asking open questions, and communicating naturally in social or office settings.",
  },
  {
    id: "vid-comm-3",
    title: "How To Speak: 3 Secrets to Increase Personal Impact",
    creator: "TEDx · Richard Newman",
    category: "Communication & English",
    duration: "16 min",
    youtubeId: "HAnw16wWaj4",
    youtubeUrl: "https://www.youtube.com/watch?v=HAnw16wWaj4",
    summary:
      "Structure your thoughts clearly with storytelling and composed breathing so listeners remember your message.",
  },

  // Self-Defence
  {
    id: "vid-def-1",
    title: "Wrist Grab Escapes: Using Leverage Over Strength",
    creator: "YouTube Self-Defence Guides",
    category: "Self-Defence",
    duration: "7 min",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=escaping+a+wrist+grab+in+self+defense+kevin+goat",
    summary:
      "Learn the 'Rule of Thumb'—rotating toward the weakest seam of an attacker's grip to break free quickly and safely.",
    keySteps: [
      "Stay calm and avoid pulling straight backward against full hand strength.",
      "Locate where the attacker's thumb meets their fingers (the weakest gap).",
      "Rotate your wrist sharply toward their thumb and snap your elbow back toward your ribs.",
      "Immediately step back to create safe distance and call for help.",
    ],
  },
  {
    id: "vid-def-2",
    title: "5 Essential Self-Defence Moves Every Beginner Should Know",
    creator: "YouTube Self-Defence Tutorials",
    category: "Self-Defence",
    duration: "9 min",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=5+basic+self+defense+moves+everyone+should+know",
    summary:
      "Gross-motor strikes designed for real-world emergencies: palm heel strike, elbow strike, knee strike, hammer fist, and vocal boundary.",
    keySteps: [
      "Palm Heel Strike: Drive the heel of your open palm upward toward the nose or chin.",
      "Elbow Strike: Pivot your hips and drive your elbow horizontally in close quarters.",
      "Knee / Groin Strike: Use a sharp upward knee or front snap kick to stun and create an escape path.",
      "Voice & Stance: Raise open hands in a 'STOP' barrier and shout 'BACK UP!' loudly to draw attention.",
    ],
  },
  {
    id: "vid-def-3",
    title: "Opposite-Side Grab & Awareness Drills for Everyday Safety",
    creator: "YouTube Krav Maga & Safety",
    category: "Self-Defence",
    duration: "8 min",
    youtubeUrl:
      "https://www.youtube.com/results?search_query=self+defence+for+beginners+opposite+wrist+grab+escape",
    summary:
      "Situational awareness habits while commuting plus step-by-step opposite-hand grip release mechanics.",
    keySteps: [
      "Scan exits and keep one hand free when walking alone at night.",
      "Keep a balanced, staggered stance so you cannot be pushed off balance easily.",
      "When escaping any hold, your goal is always distance and escape—never staying to fight.",
    ],
  },
];

export const FREE_BOOKS: FreeBook[] = [
  {
    id: "book-1",
    title: "Meditations",
    author: "Marcus Aurelius",
    topic: "Stoic Calm & Resilience",
    readTime: "Classic · Free Public Domain",
    summary:
      "Private reflections on staying calm, disciplined, and compassionate amidst daily chaos and uncertainty.",
    takeaway:
      "You have power over your mind—not outside events. Realize this, and you will find strength.",
    sourceName: "Project Gutenberg",
    readUrl: "https://www.gutenberg.org/ebooks/author/216",
  },
  {
    id: "book-2",
    title: "As a Man Thinketh",
    author: "James Allen",
    topic: "Mindset & Self-Mastery",
    readTime: "45 min read · Free eBook",
    summary:
      "A concise, timeless guide showing how steady thoughts shape character, habits, serenity, and personal confidence.",
    takeaway:
      "Calmness of mind is one of the finest jewels of wisdom—it grows through patient self-control.",
    sourceName: "Project Gutenberg #4507",
    readUrl: "https://www.gutenberg.org/ebooks/4507",
  },
  {
    id: "book-3",
    title: "The Art of Public Speaking",
    author: "Dale Carnegie & J. Berg Esenwein",
    topic: "Confidence & Communication",
    readTime: "Classic Guide · Free eBook",
    summary:
      "Practical training on overcoming stage fright, projecting a strong voice, organizing ideas, and speaking with assurance.",
    takeaway:
      "Confidence comes from preparation, sincerity, and speaking about what you genuinely care about.",
    sourceName: "Project Gutenberg #16317",
    readUrl: "https://www.gutenberg.org/ebooks/16317",
  },
  {
    id: "book-4",
    title: "Siddhartha",
    author: "Hermann Hesse",
    topic: "Mindfulness & Inner Peace",
    readTime: "3–4 hr read · Free eBook",
    summary:
      "A poetic novel set in ancient India following a young seeker's journey through ambition, stillness, and deep listening.",
    takeaway:
      "Wisdom is not communicated in clever rules; it is experienced by listening quietly to life as it flows.",
    sourceName: "Project Gutenberg #58344",
    readUrl: "https://www.gutenberg.org/ebooks/58344",
  },
  {
    id: "book-5",
    title: "How to Live on 24 Hours a Day",
    author: "Arnold Bennett",
    topic: "Daily Focus & Habit Discipline",
    readTime: "1 hr read · Free eBook",
    summary:
      "A witty, practical manual on reclaiming 60–90 quiet minutes each day for learning, reading, and deliberate self-growth.",
    takeaway:
      "Start small—guard just 30 unhurried minutes every evening before trying to overhaul your entire schedule.",
    sourceName: "Project Gutenberg #2274",
    readUrl: "https://www.gutenberg.org/ebooks/2274",
  },
  {
    id: "book-6",
    title: "A Series of Lessons in Raja Yoga",
    author: "Yogi Ramacharaka",
    topic: "Pranayama & Mind Focus",
    readTime: "Classic · Free eBook",
    summary:
      "Accessible lessons on attention control, breath awareness, mental stillness, and building inner steadiness.",
    takeaway:
      "A wandering mind can be trained gently, like guiding a student—never through harsh force.",
    sourceName: "Project Gutenberg #20888",
    readUrl: "https://www.gutenberg.org/ebooks/20888",
  },
];
