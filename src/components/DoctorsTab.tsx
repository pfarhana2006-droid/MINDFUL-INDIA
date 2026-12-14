import { useState } from "react";
import {
  BadgeCheck,
  Calendar,
  ExternalLink,
  LayoutGrid,
  Table as TableIcon,
  X,
  CheckCircle2,
} from "lucide-react";
import type { Doctor } from "../types/wellness";
import type { BookedAppointment } from "../hooks/useWellnessStore";
import { MediaArtwork } from "./MediaArtwork";

interface DoctorsTabProps {
  doctors: Doctor[];
  bookedAppointments: BookedAppointment[];
  onBookAppointment: (
    doctor: Doctor,
    slot: string,
    mode: "Video" | "Audio"
  ) => BookedAppointment;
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
}: DoctorsTabProps) {
  const [selectedLang, setSelectedLang] = useState("All");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState(SUGGESTED_SLOTS[0]);
  const [consultMode, setConsultMode] = useState<"Video" | "Audio">("Video");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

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

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-display font-medium text-[#18211D]">
            Verified Doctors &amp; Therapists
          </h1>
          <p className="text-sm text-[#5B6761]">
            RCI &amp; NMC registered mental health specialists across India.
          </p>
        </div>

        <div className="flex items-center p-1 bg-[#EAEFEA] rounded-xl self-start sm:self-auto">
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
      </div>

      {/* Language Filter Bar */}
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

      {viewMode === "cards" ? (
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
                    {doc.availability} · ₹{doc.feeInr}/session
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-[#F0F3F0]">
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
                        <span className="text-xs text-[#5B6761]">Pending</span>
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
                    {bookingDoctor.registration} · ₹{bookingDoctor.feeInr}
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
