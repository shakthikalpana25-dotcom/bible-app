import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  BookmarkPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Highlighter,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ALL_BOOKS, getChapter, hasFullText } from "../bibleData";
import { useReader } from "../context/ReaderContext";
import { useSettings } from "../context/SettingsContext";
import { useHighlights } from "../hooks/useHighlights";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useNotes } from "../hooks/useNotes";
import {
  useAddBookmark,
  useAddHistory,
  useBookmarks,
} from "../hooks/useQueries";

const HIGHLIGHT_COLORS = [
  { color: "#fef08a", label: "Yellow" },
  { color: "#bbf7d0", label: "Green" },
  { color: "#fbcfe8", label: "Pink" },
  { color: "#bae6fd", label: "Blue" },
  { color: "#fed7aa", label: "Orange" },
];

export default function ReaderPage() {
  const { book, chapter, highlightedVerse, navigate, setHighlightedVerse } =
    useReader();
  const { settings } = useSettings();
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const addHistory = useAddHistory();
  const addBookmark = useAddBookmark();
  const { data: bookmarks = [] } = useBookmarks();
  const { getHighlight, setHighlight, removeHighlight } = useHighlights();
  const { getNote, setNote, removeNote } = useNotes();

  const chapterData = getChapter(book, chapter);
  const bookMeta = ALL_BOOKS.find((b) => b.name === book);
  const totalChapters = bookMeta?.chapterCount ?? 1;

  const [copiedVerse, setCopiedVerse] = useState<number | null>(null);
  const [openPopover, setOpenPopover] = useState<number | null>(null);
  // note editing state: which verse is in note-editing mode
  const [editingNoteVerse, setEditingNoteVerse] = useState<number | null>(null);
  const [noteText, setNoteText] = useState("");
  const verseRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const [pageTurnClass, setPageTurnClass] = useState<string>("");
  const pageTurnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track history
  const addHistoryMutate = addHistory.mutate;
  useEffect(() => {
    addHistoryMutate({ book, chapter });
  }, [book, chapter, addHistoryMutate]);

  // Scroll to highlighted verse
  useEffect(() => {
    if (highlightedVerse != null) {
      const el = verseRefs.current.get(highlightedVerse);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [highlightedVerse]);

  function handleCopy(verseNum: number, text: string) {
    const ref = `${book} ${chapter}:${verseNum}`;
    navigator.clipboard.writeText(`${ref} — ${text}`);
    setCopiedVerse(verseNum);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedVerse(null), 2000);
  }

  function handleBookmark(verseNum: number) {
    if (!isLoggedIn) {
      toast.error("Sign in to save bookmarks");
      return;
    }
    const alreadyBookmarked = bookmarks.some(
      (b) =>
        b.book === book &&
        Number(b.chapter) === chapter &&
        Number(b.verse) === verseNum,
    );
    if (alreadyBookmarked) {
      toast.info("Already bookmarked");
      return;
    }
    addBookmark.mutate(
      { book, chapter, verse: verseNum },
      {
        onSuccess: () =>
          toast.success(`Bookmarked ${book} ${chapter}:${verseNum}`),
        onError: () => toast.error("Failed to save bookmark"),
      },
    );
    setOpenPopover(null);
  }

  function handleHighlightColor(verseNum: number, color: string) {
    const current = getHighlight(book, chapter, verseNum);
    if (current === color) {
      removeHighlight(book, chapter, verseNum);
    } else {
      setHighlight(book, chapter, verseNum, color);
    }
    setOpenPopover(null);
    setEditingNoteVerse(null);
  }

  function handleOpenNote(verseNum: number) {
    if (editingNoteVerse === verseNum) {
      setEditingNoteVerse(null);
    } else {
      setEditingNoteVerse(verseNum);
      setNoteText(getNote(book, chapter, verseNum) ?? "");
    }
  }

  function handleSaveNote(verseNum: number) {
    if (noteText.trim()) {
      setNote(book, chapter, verseNum, noteText.trim());
      toast.success("Note saved");
    } else {
      removeNote(book, chapter, verseNum);
    }
    setEditingNoteVerse(null);
    setOpenPopover(null);
  }

  function handleDeleteNote(verseNum: number) {
    removeNote(book, chapter, verseNum);
    setEditingNoteVerse(null);
    setNoteText("");
    toast.success("Note removed");
  }

  function closePopover() {
    setOpenPopover(null);
    setEditingNoteVerse(null);
    setHighlightedVerse(null);
  }

  const canPrev = chapter > 1;
  const canNext = chapter < totalChapters;

  function triggerPageTurn(direction: "forward" | "backward") {
    if (!settings.pageTurnEnabled) return;
    if (pageTurnTimerRef.current) clearTimeout(pageTurnTimerRef.current);
    setPageTurnClass(
      direction === "forward" ? "page-turn-forward" : "page-turn-backward",
    );
    pageTurnTimerRef.current = setTimeout(() => {
      setPageTurnClass("");
    }, 600);
  }

  function goToPrev() {
    if (canPrev) {
      triggerPageTurn("backward");
      navigate(book, chapter - 1);
    }
  }
  function goToNext() {
    if (canNext) {
      triggerPageTurn("forward");
      navigate(book, chapter + 1);
    }
  }

  const isStub =
    !hasFullText(book) ||
    (chapterData?.verses.length === 1 &&
      chapterData.verses[0].text.includes("full text available"));

  return (
    <div
      className={cn(
        "max-w-3xl mx-auto px-4 py-6 sm:px-8 sm:py-10",
        pageTurnClass,
      )}
    >
      {/* Book + Chapter header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          {/* Mobile book selector */}
          <div className="sm:hidden">
            <Select value={book} onValueChange={(val) => navigate(val, 1)}>
              <SelectTrigger className="w-40 font-body text-sm h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ALL_BOOKS.map((b) => (
                  <SelectItem
                    key={b.name}
                    value={b.name}
                    className="font-body text-sm"
                  >
                    {b.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Chapter selector */}
          <Select
            value={String(chapter)}
            onValueChange={(val) => {
              const newChapter = Number(val);
              triggerPageTurn(newChapter > chapter ? "forward" : "backward");
              navigate(book, newChapter);
            }}
          >
            <SelectTrigger
              className="w-32 font-body text-sm h-8"
              data-ocid="reader.chapter_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: totalChapters }, (_, i) => i + 1).map(
                (c) => (
                  <SelectItem
                    key={c}
                    value={String(c)}
                    className="font-body text-sm"
                  >
                    Chapter {c}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>

          {/* Prev / Next */}
          <div className="flex items-center gap-1 ml-auto">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={goToPrev}
              disabled={!canPrev}
              aria-label="Previous chapter"
              data-ocid="reader.prev_button"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={goToNext}
              disabled={!canNext}
              aria-label="Next chapter"
              data-ocid="reader.next_button"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <motion.div
          key={`${book}-${chapter}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
            {book}
          </h1>
          <p className="font-body text-lg text-muted-foreground mt-1 italic">
            Chapter {chapter}
          </p>
          <div className="mt-3 h-px bg-border" />
        </motion.div>
      </div>

      {/* Verses */}
      {!chapterData || isStub ? (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <BookOpen
            className="h-12 w-12 text-muted-foreground/40"
            strokeWidth={1}
          />
          <p className="font-display text-xl text-muted-foreground">
            Full text coming soon
          </p>
          <p className="font-body text-sm text-muted-foreground/70 max-w-xs">
            {book} {chapter} is available in the complete edition of this Bible
            app.
          </p>
        </div>
      ) : (
        <motion.div
          key={`verses-${book}-${chapter}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="space-y-0"
        >
          {chapterData.verses.map((verse, idx) => {
            const isHighlighted = highlightedVerse === verse.verse;
            const verseHighlightColor = getHighlight(
              book,
              chapter,
              verse.verse,
            );
            const hasNote = !!getNote(book, chapter, verse.verse);
            const isBookmarked = bookmarks.some(
              (bm) =>
                bm.book === book &&
                Number(bm.chapter) === chapter &&
                Number(bm.verse) === verse.verse,
            );

            return (
              <Popover
                key={verse.verse}
                open={openPopover === verse.verse}
                onOpenChange={(open) => {
                  if (open) {
                    setOpenPopover(verse.verse);
                    setHighlightedVerse(verse.verse);
                  } else {
                    closePopover();
                  }
                }}
              >
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    ref={(el) => {
                      if (el) verseRefs.current.set(verse.verse, el);
                      else verseRefs.current.delete(verse.verse);
                    }}
                    className={cn(
                      "group flex gap-3 px-3 py-2 -mx-3 rounded-sm cursor-pointer transition-all duration-150 w-full text-left",
                      !verseHighlightColor && "hover:bg-accent/40",
                      isHighlighted &&
                        !verseHighlightColor &&
                        "verse-highlight",
                    )}
                    style={
                      verseHighlightColor
                        ? { backgroundColor: `${verseHighlightColor}99` }
                        : undefined
                    }
                    data-ocid={`reader.verse.item.${idx + 1}`}
                  >
                    <span className="font-body text-xs font-semibold text-muted-foreground mt-1.5 min-w-[1.5rem] text-right flex-shrink-0 select-none flex items-start gap-0.5">
                      {verse.verse}
                      {/* Highlight indicator dot */}
                      {verseHighlightColor && (
                        <span
                          className="inline-block w-2 h-2 rounded-full mt-0.5 flex-shrink-0 ring-1 ring-black/10"
                          style={{ backgroundColor: verseHighlightColor }}
                          aria-hidden
                        />
                      )}
                    </span>
                    <p
                      className={cn(
                        "font-body text-[1.1rem] leading-[1.85] text-foreground flex-1",
                        isBookmarked && "text-primary font-medium",
                      )}
                    >
                      {verse.text}
                    </p>
                    {/* Note indicator */}
                    {hasNote && (
                      <span
                        className="self-start mt-1.5 text-amber-500 dark:text-amber-400 opacity-70 flex-shrink-0"
                        title="Has note"
                        aria-label="Has note"
                      >
                        <StickyNote className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                </PopoverTrigger>

                <PopoverContent
                  className={cn(
                    "p-2 flex flex-col gap-2",
                    editingNoteVerse === verse.verse ? "w-72" : "w-auto",
                  )}
                  align="start"
                  data-ocid="verse.popover"
                >
                  {/* Action row */}
                  <div className="flex gap-1 flex-wrap">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 font-body text-xs"
                      onClick={() => handleBookmark(verse.verse)}
                      data-ocid="verse.bookmark_button"
                    >
                      <BookmarkPlus className="h-3.5 w-3.5" />
                      {isBookmarked ? "Bookmarked" : "Bookmark"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 font-body text-xs"
                      onClick={() => handleCopy(verse.verse, verse.text)}
                      data-ocid="verse.copy_button"
                    >
                      {copiedVerse === verse.verse ? (
                        <Check className="h-3.5 w-3.5 text-green-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      Copy
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 font-body text-xs"
                      onClick={() => handleOpenNote(verse.verse)}
                      data-ocid="verse.note_button"
                    >
                      <StickyNote className="h-3.5 w-3.5" />
                      {hasNote ? "Edit Note" : "Note"}
                    </Button>
                  </div>

                  {/* Highlight swatches */}
                  <div className="flex items-center gap-1.5 px-1 pb-1">
                    <Highlighter className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                    {HIGHLIGHT_COLORS.map(({ color, label }) => (
                      <button
                        key={color}
                        type="button"
                        title={`Highlight ${label}`}
                        aria-label={`Highlight ${label}`}
                        className={cn(
                          "w-5 h-5 rounded-full ring-1 ring-black/20 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          verseHighlightColor === color &&
                            "ring-2 ring-offset-1 ring-foreground/50 scale-110",
                        )}
                        style={{ backgroundColor: color }}
                        onClick={() => handleHighlightColor(verse.verse, color)}
                        data-ocid="verse.highlight_button"
                      />
                    ))}
                    {verseHighlightColor && (
                      <button
                        type="button"
                        title="Remove highlight"
                        aria-label="Remove highlight"
                        className="w-5 h-5 rounded-full ring-1 ring-black/20 flex items-center justify-center bg-muted hover:bg-destructive/20 transition-colors"
                        onClick={() => {
                          removeHighlight(book, chapter, verse.verse);
                          setOpenPopover(null);
                          setEditingNoteVerse(null);
                        }}
                      >
                        <X className="h-2.5 w-2.5 text-muted-foreground" />
                      </button>
                    )}
                  </div>

                  {/* Note editor — expands in the popover */}
                  {editingNoteVerse === verse.verse && (
                    <div className="flex flex-col gap-2 pt-1 border-t border-border">
                      <Textarea
                        placeholder="Write your note here…"
                        className="font-body text-xs min-h-[80px] resize-none"
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        data-ocid="verse.note_textarea"
                        autoFocus
                      />
                      <div className="flex gap-1.5">
                        <Button
                          size="sm"
                          className="flex-1 h-7 font-body text-xs gap-1"
                          onClick={() => handleSaveNote(verse.verse)}
                          data-ocid="verse.note_save_button"
                        >
                          <Check className="h-3 w-3" />
                          Save
                        </Button>
                        {getNote(book, chapter, verse.verse) && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 px-2 font-body text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteNote(verse.verse)}
                            data-ocid="verse.delete_button"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2 font-body text-xs"
                          onClick={() => setEditingNoteVerse(null)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                </PopoverContent>
              </Popover>
            );
          })}
        </motion.div>
      )}

      {/* Bottom navigation */}
      <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 font-body"
          onClick={goToPrev}
          disabled={!canPrev}
          data-ocid="reader.prev_button"
        >
          <ChevronLeft className="h-4 w-4" />
          {canPrev ? `Chapter ${chapter - 1}` : "Beginning"}
        </Button>

        <span className="font-body text-sm text-muted-foreground">
          {chapter} / {totalChapters}
        </span>

        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 font-body"
          onClick={goToNext}
          disabled={!canNext}
          data-ocid="reader.next_button"
        >
          {canNext ? `Chapter ${chapter + 1}` : "End"}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-6 border-t border-border/50 text-center">
        <p className="font-body text-xs text-muted-foreground/60">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
