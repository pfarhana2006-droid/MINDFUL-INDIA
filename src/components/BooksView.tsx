import { useState } from "react";
import { Bookmark, CheckCircle2, ExternalLink } from "lucide-react";
import { FREE_BOOKS } from "../data/growthData";

interface BooksViewProps {
  savedBookIds: string[];
  finishedBookIds: string[];
  onToggleSavedBook: (id: string) => void;
  onToggleFinishedBook: (id: string) => void;
}

export function BooksView({
  savedBookIds,
  finishedBookIds,
  onToggleSavedBook,
  onToggleFinishedBook,
}: BooksViewProps) {
  const [filter, setFilter] = useState<"all" | "saved" | "finished">("all");

  const filtered = FREE_BOOKS.filter((book) => {
    if (filter === "saved") return savedBookIds.includes(book.id);
    if (filter === "finished") return finishedBookIds.includes(book.id);
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-display font-medium text-[#18211D]">
            Free Good Books Library
          </h2>
          <p className="text-sm text-[#5B6761]">
            Timeless public-domain books on mindfulness, clarity, communication, and self-mastery.
          </p>
        </div>

        <div className="flex items-center p-1 bg-[#EAEFEA] rounded-xl self-start sm:self-auto">
          {(
            [
              { id: "all", label: "All Books" },
              { id: "saved", label: "Saved" },
              { id: "finished", label: "Finished" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                filter === item.id
                  ? "bg-white text-[#18211D] shadow-sm"
                  : "text-[#5B6761] hover:text-[#18211D]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E1E6E1] p-8 text-center text-sm text-[#5B6761]">
          No books in this list yet. Switch to All Books to explore free reads.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((book) => {
            const isSaved = savedBookIds.includes(book.id);
            const isFinished = finishedBookIds.includes(book.id);

            return (
              <article
                key={book.id}
                className="bg-white rounded-2xl border border-[#E1E6E1] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5B6761]">
                        {book.topic} · {book.readTime}
                      </p>
                      <h3 className="text-lg font-display font-medium text-[#18211D] mt-0.5">
                        {book.title}
                      </h3>
                      <p className="text-xs text-[#49554F]">
                        by {book.author} · {book.sourceName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSavedBook(book.id)}
                      aria-label={isSaved ? "Remove bookmark" : "Save book"}
                      className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center border transition-colors shrink-0 ${
                        isSaved
                          ? "bg-[#ECF3EE] border-[#1F4E3D]/30 text-[#1F4E3D]"
                          : "bg-white border-[#DCE3DC] text-[#5B6761] hover:bg-[#F5F7F5]"
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? "fill-[#1F4E3D]" : ""}`}
                      />
                    </button>
                  </div>

                  <p className="text-xs text-[#49554F] leading-relaxed">
                    {book.summary}
                  </p>

                  <div className="p-3 rounded-xl bg-[#F7F9F7] border border-[#E6ECE6]">
                    <p className="text-[11px] font-medium text-[#5B6761]">
                      Core Takeaway
                    </p>
                    <p className="text-xs text-[#18211D] mt-0.5 leading-relaxed">
                      “{book.takeaway}”
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-2 border-t border-[#F0F3F0]">
                  <a
                    href={book.readUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#1F4E3D] text-white text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#193F31] transition-colors whitespace-nowrap"
                  >
                    <span>Read Free Online</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleFinishedBook(book.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      isFinished
                        ? "bg-[#ECF3EE] border-[#1F4E3D] text-[#1F4E3D]"
                        : "bg-white border-[#DCE3DC] text-[#334039] hover:bg-[#F5F7F5]"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isFinished ? "Finished" : "Mark Read"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
