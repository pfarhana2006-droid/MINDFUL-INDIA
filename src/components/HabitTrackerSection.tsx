import { useState } from "react";
import { Check, Plus, Trash2, X } from "lucide-react";
import type { Habit, HabitCategory } from "../types/wellness";

interface HabitTrackerSectionProps {
  habits: Habit[];
  onToggleHabitDate: (habitId: string, dateStr: string) => void;
  onAddHabit: (title: string, category: HabitCategory) => void;
  onDeleteHabit: (habitId: string) => void;
}

const HABIT_CATEGORIES: HabitCategory[] = [
  "Mindfulness",
  "Movement",
  "Learning",
  "Communication",
  "Sleep",
];

function getLast7Days(): Array<{ dateStr: string; label: string; isToday: boolean }> {
  const days: Array<{ dateStr: string; label: string; isToday: boolean }> = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      dateStr: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-IN", { weekday: "narrow" }),
      isToday: i === 0,
    });
  }
  return days;
}

function getStreak(completedDates: string[], todayStr: string): number {
  const set = new Set(completedDates);
  let streak = 0;
  const cursor = new Date(todayStr);
  if (!set.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function HabitTrackerSection({
  habits,
  onToggleHabitDate,
  onAddHabit,
  onDeleteHabit,
}: HabitTrackerSectionProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<HabitCategory>("Mindfulness");

  const days = getLast7Days();
  const todayStr = days[days.length - 1].dateStr;
  const completedTodayCount = habits.filter((h) =>
    h.completedDates.includes(todayStr)
  ).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddHabit(title, category);
    setTitle("");
    setShowAddForm(false);
  };

  return (
    <section className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-display font-medium text-[#18211D]">
            Daily Habit Tracker
          </h2>
          <p className="text-xs text-[#5B6761] tabular-nums">
            {completedTodayCount} of {habits.length} completed today
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F2F5F2] text-[#1F4E3D] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#E5ECE6] transition-colors self-start sm:self-auto whitespace-nowrap"
        >
          {showAddForm ? (
            <>
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Add Habit</span>
            </>
          )}
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3.5 rounded-2xl bg-[#F7F9F7] border border-[#E5EBE5]"
        >
          <input
            type="text"
            required
            maxLength={80}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Practice 10 mins Surya Namaskar"
            className="sm:col-span-6 min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as HabitCategory)}
            className="sm:col-span-4 min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
          >
            {HABIT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="sm:col-span-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31] transition-colors whitespace-nowrap"
          >
            Save
          </button>
        </form>
      )}

      {habits.length === 0 ? (
        <p className="text-sm text-[#5B6761] py-4">
          No habits added yet. Tap Add Habit to start a gentle daily routine.
        </p>
      ) : (
        <div className="divide-y divide-[#EEF2EE]">
          {habits.map((habit) => {
            const doneToday = habit.completedDates.includes(todayStr);
            const streak = getStreak(habit.completedDates, todayStr);
            return (
              <div
                key={habit.id}
                className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleHabitDate(habit.id, todayStr)}
                    aria-label={
                      doneToday
                        ? `Mark ${habit.title} incomplete`
                        : `Complete ${habit.title} today`
                    }
                    className={`min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
                      doneToday
                        ? "bg-[#1F4E3D] border-[#1F4E3D] text-white"
                        : "bg-white border-[#CFD8CF] text-transparent hover:border-[#1F4E3D]"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </button>

                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium truncate ${
                        doneToday
                          ? "text-[#18211D]"
                          : "text-[#2B3731]"
                      }`}
                    >
                      {habit.title}
                    </p>
                    <p className="text-xs text-[#5B6761] tabular-nums">
                      {habit.category} · {streak} day streak
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 pl-14 sm:pl-0">
                  <div className="flex items-center gap-1.5">
                    {days.map((d) => {
                      const done = habit.completedDates.includes(d.dateStr);
                      return (
                        <button
                          key={d.dateStr}
                          type="button"
                          onClick={() => onToggleHabitDate(habit.id, d.dateStr)}
                          title={`${habit.title} on ${d.dateStr}`}
                          className={`w-7 h-7 rounded-lg text-[11px] font-medium flex items-center justify-center transition-colors ${
                            done
                              ? "bg-[#1F4E3D] text-white"
                              : d.isToday
                                ? "bg-[#ECF3EE] text-[#1F4E3D] border border-[#BFD3C4]"
                                : "bg-[#F3F5F3] text-[#68756E]"
                          }`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteHabit(habit.id)}
                    aria-label={`Remove ${habit.title}`}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#7A857F] hover:text-[#8E3535] hover:bg-[#FDF2F2] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
