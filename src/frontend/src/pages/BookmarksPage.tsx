import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Bookmark, LogIn, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { getChapter } from "../bibleData";
import { useReader } from "../context/ReaderContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useBookmarks, useDeleteBookmark } from "../hooks/useQueries";

export default function BookmarksPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const { data: bookmarks = [], isLoading } = useBookmarks();
  const deleteBookmark = useDeleteBookmark();
  const { navigate } = useReader();
  const router = useNavigate();

  function handleDelete(book: string, chapter: number, verse: number) {
    deleteBookmark.mutate(
      { book, chapter, verse },
      {
        onSuccess: () => toast.success("Bookmark removed"),
        onError: () => toast.error("Failed to remove bookmark"),
      },
    );
  }

  function handleNavigate(book: string, chapter: number, verse: number) {
    navigate(book, chapter, verse);
    router({ to: "/" });
  }

  function getVersePreview(
    book: string,
    chapter: number,
    verse: number,
  ): string {
    const chapterData = getChapter(book, chapter);
    const verseData = chapterData?.verses.find((v) => v.verse === verse);
    if (!verseData) return "";
    const words = verseData.text.split(" ").slice(0, 12).join(" ");
    return verseData.text.split(" ").length > 12 ? `${words}…` : words;
  }

  if (!isLoggedIn) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-1">
            Bookmarks
          </h1>
          <p className="font-body text-muted-foreground mb-8 italic">
            Save your favourite verses for quick reference
          </p>
        </motion.div>

        <div className="flex flex-col items-center justify-center py-16 gap-6 text-center max-w-sm mx-auto">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
            <Bookmark className="h-7 w-7 text-primary" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-foreground mb-2">
              Sign in to save bookmarks
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Create an account to bookmark verses, sync across devices, and
              build your personal library of scripture.
            </p>
          </div>
          <Button
            size="lg"
            className="gap-2 font-body"
            onClick={login}
            disabled={isLoggingIn}
            data-ocid="auth.login_button"
          >
            <LogIn className="h-4 w-4" />
            {isLoggingIn ? "Signing in…" : "Sign In"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-1">
          Bookmarks
        </h1>
        <p className="font-body text-muted-foreground italic">
          Your saved verses
        </p>
        <div className="mt-4 h-px bg-border" />
      </motion.div>

      {isLoading ? (
        <div className="space-y-3" data-ocid="bookmarks.loading_state">
          {(["a", "b", "c", "d"] as const).map((k) => (
            <div key={k} className="flex gap-3 p-3">
              <Skeleton className="w-24 h-4" />
              <Skeleton className="flex-1 h-4" />
            </div>
          ))}
        </div>
      ) : bookmarks.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 text-center gap-4"
          data-ocid="bookmarks.empty_state"
        >
          <Bookmark
            className="h-12 w-12 text-muted-foreground/30"
            strokeWidth={1}
          />
          <p className="font-display text-xl text-muted-foreground">
            No bookmarks yet
          </p>
          <p className="font-body text-sm text-muted-foreground/70 max-w-xs">
            Click on any verse while reading to bookmark it for later.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="font-body gap-1.5"
            onClick={() => router({ to: "/" })}
          >
            <ArrowRight className="h-3.5 w-3.5" />
            Start Reading
          </Button>
        </div>
      ) : (
        <AnimatePresence initial={false}>
          <div className="space-y-1" data-ocid="bookmarks.list">
            {bookmarks.map((bm, idx) => {
              const bookName = bm.book;
              const chap = Number(bm.chapter);
              const verse = Number(bm.verse);
              const preview = getVersePreview(bookName, chap, verse);

              return (
                <motion.div
                  key={`${bookName}-${chap}-${verse}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: idx * 0.04, duration: 0.2 }}
                  data-ocid={`bookmarks.item.${idx + 1}`}
                >
                  <div
                    className={cn(
                      "group flex items-start gap-3 p-3 rounded-md",
                      "hover:bg-accent/30 transition-colors",
                    )}
                  >
                    <button
                      type="button"
                      className="flex-1 text-left min-w-0"
                      onClick={() => handleNavigate(bookName, chap, verse)}
                    >
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-body text-sm font-semibold text-primary">
                          {bookName} {chap}:{verse}
                        </span>
                      </div>
                      {preview && (
                        <p className="font-body text-sm text-muted-foreground leading-relaxed truncate">
                          {preview}
                        </p>
                      )}
                      {bm.text && (
                        <p className="font-body text-xs text-muted-foreground/70 italic mt-0.5">
                          Note: {bm.text}
                        </p>
                      )}
                    </button>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all"
                        onClick={() => handleNavigate(bookName, chap, verse)}
                        aria-label="Go to verse"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                        onClick={() => handleDelete(bookName, chap, verse)}
                        disabled={deleteBookmark.isPending}
                        aria-label="Remove bookmark"
                        data-ocid={`bookmarks.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
