import { useState } from "react";
import {
  BadgeCheck,
  Calendar,
  ExternalLink,
  LayoutGrid,
  Table as TableIcon,
  X,
  CheckCircle2,
  Plus,
  PhoneCall,
  Trash2,
  ShieldCheck,
} from "lucide-react";
import type { Doctor } from "../types/wellness";
import type { BookedAppointment } from "../hooks/useWellnessStore";
import { INDIA_HELPLINES } from "../data/seedData";
import { MediaArtwork } from "./MediaArtwork";

interface DoctorsTabProps {
  doctors: Doctor[];
  bookedAppointments: BookedAppointment[];
  onBookAppointment: (
    doctor: Doctor,
    slot: string,
    mode: "Video" | "Audio"
  ) => BookedAppointment;
  onAddDoctor: (doc: Omit<Doctor, "id">) => void;
  onDeleteDoctor: (doctorId: string) => void;
}

const LANGUAGE_FILTERS = [
  "All",
  "English",
  "Hindi",
  "Tamil",
  "Malayalam",
  "Marathi",
  "Telugu",
  "Punjabi",
];

const SUGGESTED_SLOTS = [
  "Tomorrow · 11:00 AM IST",
  "Tomorrow · 5:30 PM IST",
  "Thu · 10:30 AM IST",
  "Sat · 4:00 PM IST",
];

export function DoctorsTab({
  doctors,
  bookedAppointments,
  onBookAppointment,
  onAddDoctor,
  onDeleteDoctor,
}: DoctorsTabProps) {
  const [selectedLang, setSelectedLang] = useState("All");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState(SUGGESTED_SLOTS[0]);
  const [consultMode, setConsultMode] = useState<"Video" | "Audio">("Video");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [doctorName, setDoctorName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [languagesInput, setLanguagesInput] = useState("English, Hindi");
  const [experience, setExperience] = useState("");
  const [availability, setAvailability] = useState("Mon–Sat · 10 AM – 6 PM IST");
  const [bookingLink, setBookingLink] = useState("");
  const [city, setCity] = useState("");
  const [registration, setRegistration] = useState("");
  const [verified, setVerified] = useState(false);

  const filtered =
    selectedLang === "All"
      ? doctors
      : doctors.filter((doc) => doc.languages.includes(selectedLang));

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDoctor) return;
    onBookAppointment(bookingDoctor, selectedSlot, consultMode);
    setBookingConfirmed(true);
  };

  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorName.trim() || !specialty.trim()) return;
    const languages = languagesInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    onAddDoctor({
      doctorName: doctorName.trim(),
      specialty: specialty.trim(),
      languages: languages.length > 0 ? languages : ["English"],
      experience: experience.trim() || "1 yr",
      availability: availability.trim() || "By appointment",
      photo: "",
      bookingLink: bookingLink.trim(),
      verified,
      city: city.trim() || "India",
      feeInr: 0,
      registration: registration.trim(),
    });

    setDoctorName("");
    setSpecialty("");
    setLanguagesInput("English, Hindi");
    setExperience("");
    setAvailability("Mon–Sat · 10 AM – 6 PM IST");
    setBookingLink("");
    setCity("");
    setRegistration("");
    setVerified(false);
    setShowAddDoctor(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-display font-medium text-[#18211D]">
            Doctors &amp; Mental Health Support
          </h1>
          <p className="text-sm text-[#5B6761]">
            Add your own trusted specialist or reach verified national helplines in India.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {doctors.length > 0 && (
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
          )}

          <button
            type="button"
            onClick={() => setShowAddDoctor(true)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#193F31] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Doctor</span>
          </button>
        </div>
      </div>

      {/* Language Filter Bar (shown when doctors exist) */}
      {doctors.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {LANGUAGE_FILTERS.map((lang) => {
            const active = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#1F4E3D] text-white"
                    : "bg-white border border-[#E1E6E1] text-[#334039] hover:bg-[#F0F4F0]"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      )}

      {bookedAppointments.length > 0 && (
        <div className="bg-[#ECF3EE] border border-[#D4E3D8] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-[#1F4E3D]">
              Upcoming consultation
            </p>
            <p className="text-sm text-[#18211D] font-medium mt-0.5">
              {bookedAppointments[0].doctorName} · {bookedAppointments[0].slot} ·{" "}
              {bookedAppointments[0].mode}
            </p>
          </div>
          <span className="text-xs text-[#49554F] tabular-nums">
            {bookedAppointments.length} booked
          </span>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-[#E1E6E1] p-6 sm:p-7 space-y-3">
            <h2 className="text-lg font-display font-medium text-[#18211D]">
              No saved doctors yet
            </h2>
            <p className="text-sm text-[#49554F] leading-relaxed max-w-2xl">
              To ensure every listing is genuine, pre-recorded placeholder doctors have been removed. You can add your own real therapist or psychiatrist using <strong>Add Doctor</strong>, or connect with official Indian mental health directories below.
            </p>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setShowAddDoctor(true)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#193F31] transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Your Doctor</span>
              </button>
              <a
                href="https://telemanas.mohfw.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE3DC] text-xs font-medium text-[#1F4E3D] inline-flex items-center gap-1.5 hover:bg-[#F5F7F5] transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Tele MANAS (Govt. of India)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://rehabcouncil.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE3DC] text-xs font-medium text-[#334039] inline-flex items-center gap-1.5 hover:bg-[#F5F7F5] transition-colors"
              >
                <span>RCI Psychologist Registry</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <section className="bg-white rounded-3xl border border-[#E1E6E1] p-5 sm:p-6 space-y-3">
            <h2 className="text-base font-display font-medium text-[#18211D]">
              24×7 Free Mental Health Helplines in India
            </h2>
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
        </div>
      ) : viewMode === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-[#E1E6E1] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <MediaArtwork
                  src={doc.photo}
                  alt={doc.doctorName}
                  variant="avatar"
                  initials={doc.doctorName}
                  className="w-16 h-16 rounded-2xl shrink-0 text-lg"
                />

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-medium text-[#18211D] truncate">
                      {doc.doctorName}
                    </h2>
                    {doc.verified && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1F4E3D] shrink-0">
                        <BadgeCheck className="w-4 h-4" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#49554F] leading-snug">
                    {doc.specialty}
                  </p>

                  <p className="text-xs text-[#5B6761] tabular-nums">
                    {doc.languages.join(", ")} · {doc.experience} exp · {doc.city}
                  </p>

                  <p className="text-xs text-[#5B6761]">
                    {doc.availability}
                    {doc.registration ? ` · ${doc.registration}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#F0F3F0]">
                <button
                  type="button"
                  onClick={() => {
                    setBookingDoctor(doc);
                    setBookingConfirmed(false);
                  }}
                  className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#193F31] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Consultation</span>
                </button>

                {doc.bookingLink && (
                  <a
                    href={doc.bookingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DCE3DC] text-xs font-medium text-[#334039] inline-flex items-center justify-center gap-1.5 hover:bg-[#F5F7F5] transition-colors whitespace-nowrap"
                    title={doc.bookingLink}
                  >
                    <span>Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onDeleteDoctor(doc.id)}
                  aria-label={`Remove ${doc.doctorName}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#DCE3DC] text-[#7A857F] hover:text-[#8E3535] hover:bg-[#FDF2F2] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#E1E6E1] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#E1E6E1] bg-[#F7F9F7] text-xs font-medium text-[#5B6761]">
                  <th className="py-3 px-4">Photo</th>
                  <th className="py-3 px-4">Doctor Name</th>
                  <th className="py-3 px-4">Specialty</th>
                  <th className="py-3 px-4">Languages</th>
                  <th className="py-3 px-4">Experience</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4">Verified</th>
                  <th className="py-3 px-4 text-right">Booking Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2EE] text-sm">
                {filtered.map((doc) => (
                  <tr key={doc.id} className="hover:bg-[#FAFBF9]">
                    <td className="py-3 px-4">
                      <MediaArtwork
                        src={doc.photo}
                        alt={doc.doctorName}
                        variant="avatar"
                        initials={doc.doctorName}
                        className="w-10 h-10 rounded-xl text-xs"
                      />
                    </td>
                    <td className="py-3 px-4 font-medium text-[#18211D] whitespace-nowrap">
                      {doc.doctorName}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#49554F]">
                      {doc.specialty}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#49554F]">
                      {doc.languages.join(", ")}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#49554F] tabular-nums whitespace-nowrap">
                      {doc.experience}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#49554F] whitespace-nowrap">
                      {doc.availability}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {doc.verified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1F4E3D]">
                          <BadgeCheck className="w-4 h-4" />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="text-xs text-[#5B6761]">Unverified</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setBookingDoctor(doc);
                          setBookingConfirmed(false);
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#1F4E3D] text-white text-xs font-medium hover:bg-[#193F31]"
                      >
                        Book
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {showAddDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18211D]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Add doctor"
        >
          <form
            onSubmit={handleCreateDoctor}
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E1E6E1] p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-display font-medium text-[#18211D]">
                Add Doctor or Therapist
              </h2>
              <button
                type="button"
                onClick={() => setShowAddDoctor(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[#5B6761] hover:bg-[#F1F4F1]"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#49554F] mb-1">
                  Doctor / Therapist Name
                </label>
                <input
                  type="text"
                  required
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  placeholder="e.g., Dr. Priya Menon"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#49554F] mb-1">
                  Specialty
                </label>
                <input
                  type="text"
                  required
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder="e.g., Clinical Psychologist · CBT"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#49554F] mb-1">
                    Languages
                  </label>
                  <input
                    type="text"
                    value={languagesInput}
                    onChange={(e) => setLanguagesInput(e.target.value)}
                    placeholder="English, Hindi"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#49554F] mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g., 7 yrs"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#49554F] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Mumbai"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#49554F] mb-1">
                    RCI / NMC Reg. (optional)
                  </label>
                  <input
                    type="text"
                    value={registration}
                    onChange={(e) => setRegistration(e.target.value)}
                    placeholder="Registration ID"
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#49554F] mb-1">
                  Availability
                </label>
                <input
                  type="text"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#49554F] mb-1">
                  Booking Link (optional)
                </label>
                <input
                  type="url"
                  value={bookingLink}
                  onChange={(e) => setBookingLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D8E0D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E3D]/30"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#334039] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={verified}
                  onChange={(e) => setVerified(e.target.checked)}
                  className="w-4 h-4 accent-[#1F4E3D]"
                />
                <span>I have verified this practitioner's RCI / NMC registration</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#193F31] transition-colors"
            >
              Save Doctor
            </button>
          </form>
        </div>
      )}

      {/* Booking Sheet */}
      {bookingDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#18211D]/45 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Book session with ${bookingDoctor.doctorName}`}
        >
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E1E6E1] p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <MediaArtwork
                  src={bookingDoctor.photo}
                  alt={bookingDoctor.doctorName}
                  variant="avatar"
                  initials={bookingDoctor.doctorName}
                  className="w-12 h-12 rounded-xl shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="text-base font-display font-medium text-[#18211D] truncate">
                    {bookingDoctor.doctorName}
                  </h2>
                  <p className="text-xs text-[#5B6761] truncate">
                    {bookingDoctor.specialty}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookingDoctor(null)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[#5B6761] hover:bg-[#F1F4F1]"
                aria-label="Close booking dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingConfirmed ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#ECF3EE] text-[#1F4E3D] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="text-sm space-y-1">
                    <p className="font-medium">Consultation request saved</p>
                    <p className="text-xs text-[#334039]">
                      {bookingDoctor.doctorName} · {selectedSlot} ({consultMode})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingDoctor(null)}
                  className="w-full min-h-[48px] rounded-xl bg-[#1F4E3D] text-white text-sm font-medium"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#49554F] mb-2">
                    Consultation Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["Video", "Audio"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setConsultMode(mode)}
                        className={`min-h-[44px] rounded-xl text-xs font-medium border transition-colors ${
                          consultMode === mode
                            ? "bg-[#1F4E3D] text-white border-[#1F4E3D]"
                            : "bg-white text-[#334039] border-[#D8E0D8]"
                        }`}
                      >
                        {mode} Call
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#49554F] mb-2">
                    Select Slot (IST)
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {SUGGESTED_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`min-h-[44px] px-3.5 rounded-xl text-xs font-medium text-left border transition-colors tabular-nums ${
                          selectedSlot === slot
                            ? "bg-[#ECF3EE] text-[#1F4E3D] border-[#1F4E3D]"
                            : "bg-white text-[#334039] border-[#D8E0D8]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-xl bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#193F31] transition-colors"
                >
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
