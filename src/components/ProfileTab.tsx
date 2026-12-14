import { useEffect, useState } from "react";
import { Check, PhoneCall, ShieldAlert, Camera, Plus } from "lucide-react";
import type {
  DailyAffirmation,
  Doctor,
  Meditation,
  UserProfile,
} from "../types/wellness";
import type { BookedAppointment } from "../hooks/useWellnessStore";
import { INDIA_HELPLINES } from "../data/seedData";
import { MediaArtwork } from "./MediaArtwork";

interface ProfileTabProps {
  userProfile: UserProfile;
  onUpdateProfile: (next: UserProfile) => void;
  affirmations: DailyAffirmation[];
  meditations: Meditation[];
  doctors: Doctor[];
  bookedAppointments: BookedAppointment[];
  onAddAffirmation: (quote: string, smallAction: string) => void;
}

type TableViewKey = "users" | "affirmations" | "meditations" | "doctors";

export function ProfileTab({
  userProfile,
  onUpdateProfile,
  affirmations,
  meditations,
  doctors,
  bookedAppointments,
  onAddAffirmation,
}: ProfileTabProps) {
  const [form, setForm] = useState<UserProfile>(userProfile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [activeTable, setActiveTable] = useState<TableViewKey>("users");
  const [newQuote, setNewQuote] = useState("");
  const [newAction, setNewAction] = useState("");

  useEffect(() => {
    setForm(userProfile);
  }, [userProfile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      personalGoal: form.personalGoal.trim(),
      emergencyContact: form.emergencyContact.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, photo: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddAffirmationRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuote.trim() || !newAction.trim()) return;
    onAddAffirmation(newQuote, newAction);
    setNewQuote("");
    setNewAction("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-medium text-[#18211D]">
          Profile &amp; Care Space
        </h1>
        <p className="text-sm text-[#5B6761]">
          Manage your personal wellness goal, emergency contact, and saved records.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editable User Profile */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-white rounded-3xl border border-[#E1E6E1] p-6 space-y-5"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <MediaArtwork
                src={form.photo}
                alt={form.name}
                variant="avatar"
                initials={form.name}
                className="w-16 h-16 rounded-2xl text-xl"
              />
              <label
                className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full bg-[#1F4E3D] text-white flex items-center justify-center cursor-pointer shadow-sm hover:bg-[#193F31]"
                title="Upload profile photo"
              >
                <Camera className="w-3.5 h-3.5" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-display font-medium text-[#18211D] truncate">
                {form.name || "Your Name"}
              </h2>
              <p className="text-xs text-[#5B6761] truncate">{form.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#49554F] mb-1.5">
                Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#49554F] mb-1.5">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#49554F] mb-1.5">
              Personal Goal
            </label>
            <textarea
              rows={2}
              value={form.personalGoal}
              onChange={(e) =>
                setForm({ ...form, personalGoal: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#49554F] mb-1.5">
              Emergency Contact
            </label>
            <input
              type="text"
              value={form.emergencyContact}
              onChange={(e) =>
                setForm({ ...form, emergencyContact: e.target.value })
              }
              placeholder="Name (Relation) · +91 XXXXX XXXXX"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            {savedNotice ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F4E3D]">
                <Check className="w-4 h-4" />
                <span>Profile updated</span>
              </span>
            ) : (
              <span className="text-xs text-[#5B6761]">
                Saved privately on this device
              </span>
            )}

            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31] transition-colors whitespace-nowrap"
            >
              Save Profile
            </button>
          </div>
        </form>

        {/* India Helplines & Emergency Support */}
        <div className="lg:col-span-5 space-y-4">
          <section className="bg-white rounded-3xl border border-[#E1E6E1] p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-[#18211D]">
              <ShieldAlert className="w-4 h-4 text-[#1F4E3D]" />
              <h2 className="text-base font-display font-medium">
                24×7 Support Helplines (India)
              </h2>
            </div>

            <div className="divide-y divide-[#EEF2EE]">
              {INDIA_HELPLINES.map((line) => (
                <div
                  key={line.name}
                  className="py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#18211D]">
                      {line.name}
                    </p>
                    <p className="text-xs text-[#5B6761]">{line.hours}</p>
                  </div>
                  <a
                    href={`tel:${line.number.replace(/[^+\d]/g, "")}`}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#ECF3EE] text-[#1F4E3D] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#DCE9E0] transition-colors tabular-nums whitespace-nowrap shrink-0"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{line.number}</span>
                  </a>
                </div>
              ))}
            </div>
          </section>

          {bookedAppointments.length > 0 && (
            <section className="bg-white rounded-3xl border border-[#E1E6E1] p-5 space-y-3">
              <h2 className="text-base font-display font-medium text-[#18211D]">
                Booked Sessions
              </h2>
              <div className="divide-y divide-[#EEF2EE]">
                {bookedAppointments.map((apt) => (
                  <div key={apt.id} className="py-2.5 text-sm">
                    <p className="font-medium text-[#18211D]">
                      {apt.doctorName}
                    </p>
                    <p className="text-xs text-[#5B6761] tabular-nums">
                      {apt.slot} · {apt.mode}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Structured Wellness Tables Section */}
      <section className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-display font-medium text-[#18211D]">
              Wellness Data Tables
            </h2>
            <p className="text-xs text-[#5B6761]">
              Structured records for Users, Daily Affirmations, Meditations, and Doctors.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto p-1 bg-[#EAEFEA] rounded-xl">
            {(
              [
                { key: "users", label: "Users Profile" },
                { key: "affirmations", label: "Daily Affirmations" },
                { key: "meditations", label: "Meditations" },
                { key: "doctors", label: "Doctors" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTable(tab.key)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTable === tab.key
                    ? "bg-white text-[#18211D] shadow-sm"
                    : "text-[#5B6761] hover:text-[#18211D]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTable === "users" && (
          <div className="overflow-x-auto border border-[#EEF2EE] rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#EEF2EE] bg-[#F7F9F7] text-xs font-medium text-[#5B6761]">
                  <th className="py-3 px-4">Photo</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Personal Goal</th>
                  <th className="py-3 px-4">Emergency Contact</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="py-3 px-4">
                    <MediaArtwork
                      src={userProfile.photo}
                      alt={userProfile.name}
                      variant="avatar"
                      initials={userProfile.name}
                      className="w-9 h-9 rounded-xl text-xs"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium text-[#18211D]">
                    {userProfile.name}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#49554F]">
                    {userProfile.email}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#49554F] max-w-xs">
                    {userProfile.personalGoal}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#49554F] tabular-nums">
                    {userProfile.emergencyContact}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTable === "affirmations" && (
          <div className="space-y-4">
            <form
              onSubmit={handleAddAffirmationRow}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5"
            >
              <input
                type="text"
                value={newQuote}
                onChange={(e) => setNewQuote(e.target.value)}
                placeholder="New affirmation quote..."
                required
                className="sm:col-span-5 min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-xs focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
              />
              <input
                type="text"
                value={newAction}
                onChange={(e) => setNewAction(e.target.value)}
                placeholder="Small actionable step..."
                required
                className="sm:col-span-5 min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-xs focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
              />
              <button
                type="submit"
                className="sm:col-span-2 min-h-[42px] px-3 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center justify-center gap-1 hover:bg-[#193F31]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </form>

            <div className="overflow-x-auto border border-[#EEF2EE] rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-[#EEF2EE] bg-[#F7F9F7] text-xs font-medium text-[#5B6761]">
                    <th className="py-3 px-4">Quote</th>
                    <th className="py-3 px-4">Small Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2EE] text-xs sm:text-sm">
                  {affirmations.map((aff) => (
                    <tr key={aff.id}>
                      <td className="py-3 px-4 font-medium text-[#18211D]">
                        {aff.quote}
                      </td>
                      <td className="py-3 px-4 text-[#49554F]">
                        {aff.smallAction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTable === "meditations" && (
          <div className="overflow-x-auto border border-[#EEF2EE] rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#EEF2EE] bg-[#F7F9F7] text-xs font-medium text-[#5B6761]">
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4">Audio File</th>
                  <th className="py-3 px-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2EE] text-xs">
                {meditations.map((m) => (
                  <tr key={m.id}>
                    <td className="py-3 px-4 font-medium text-[#18211D]">
                      {m.title}
                    </td>
                    <td className="py-3 px-4 text-[#49554F]">{m.category}</td>
                    <td className="py-3 px-4 text-[#49554F] tabular-nums">
                      {m.duration}
                    </td>
                    <td className="py-3 px-4 text-[#5B6761]">{m.audioFile}</td>
                    <td className="py-3 px-4 text-[#49554F] max-w-xs">
                      {m.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTable === "doctors" && (
          <div className="overflow-x-auto border border-[#EEF2EE] rounded-2xl">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-[#EEF2EE] bg-[#F7F9F7] text-xs font-medium text-[#5B6761]">
                  <th className="py-3 px-4">Doctor Name</th>
                  <th className="py-3 px-4">Specialty</th>
                  <th className="py-3 px-4">Languages</th>
                  <th className="py-3 px-4">Experience</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4">Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2EE] text-xs">
                {doctors.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-5 px-4 text-center text-[#5B6761]"
                    >
                      No doctors added yet. Add a practitioner in the Doctors tab.
                    </td>
                  </tr>
                ) : (
                  doctors.map((d) => (
                    <tr key={d.id}>
                      <td className="py-3 px-4 font-medium text-[#18211D]">
                        {d.doctorName}
                      </td>
                      <td className="py-3 px-4 text-[#49554F]">{d.specialty}</td>
                      <td className="py-3 px-4 text-[#49554F]">
                        {d.languages.join(", ")}
                      </td>
                      <td className="py-3 px-4 text-[#49554F] tabular-nums">
                        {d.experience}
                      </td>
                      <td className="py-3 px-4 text-[#49554F]">
                        {d.availability}
                      </td>
                      <td className="py-3 px-4 text-[#1F4E3D] font-medium">
                        {d.verified ? "Verified" : "Unverified"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
