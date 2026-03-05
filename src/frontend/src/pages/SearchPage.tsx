import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { BIBLE } from "../bibleData";
import { useReader } from "../context/ReaderContext";

interface SearchResult {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

function highlightText(text: string, query: string) {
  if (!query.trim()) return text;
  const regex = new RegExp(
    `(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi",
  );
  const parts = text.split(regex);
  let markCount = 0;
  return parts.map((part) => {
    if (regex.test(part)) {
      markCount += 1;
      return (
        <mark
          key={`mark-${part}-${markCount}`}
          className="bg-accent/60 text-accent-foreground rounded px-0.5"
        >
          {part}
        </mark>
      );
    }
    return part;
  });
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { navigate } = useReader();
  const router = useNavigate();

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const out: SearchResult[] = [];
    for (const book of BIBLE) {
      for (const chapter of book.chapters) {
        for (const verse of chapter.verses) {
          if (verse.text.toLowerCase().includes(q)) {
            out.push({
              book: book.name,
              chapter: chapter.chapter,
              verse: verse.verse,
              text: verse.text,
            });
            if (out.length >= 200) break;
          }
        }
        if (out.length >= 200) break;
      }
      if (out.length >= 200) break;
    }
    return out;
  }, [query]);

  function handleResultClick(result: SearchResult) {
    navigate(result.book, result.chapter, result.verse);
    router({ to: "/" });
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-1">
          Search Scripture
        </h1>
        <p className="font-body text-muted-foreground mb-6 italic">
          Search across all books of the King James Bible
        </p>

        {/* Search input */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a word or phrase…"
            className="pl-9 font-body text-base h-11"
            autoFocus
            data-ocid="search.search_input"
          />
          {query && (
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
              onClick={() => setQuery("")}
            >
              Clear
            </button>
          )}
        </div>

        {/* Status */}
        {query.length >= 2 && (
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="font-body text-xs">
              {results.length}
              {results.length === 200 ? "+" : ""} result
              {results.length !== 1 ? "s" : ""}
            </Badge>
            {results.length === 200 && (
              <span className="text-xs text-muted-foreground font-body">
                Showing first 200 results — refine your search for more precise
                results
              </span>
            )}
          </div>
        )}
      </motion.div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {query.length < 2 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center gap-4"
          >
            <BookOpen
              className="h-12 w-12 text-muted-foreground/30"
              strokeWidth={1}
            />
            <p className="font-body text-muted-foreground">
              Enter at least 2 characters to search
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              {["faith", "love", "peace", "grace", "mercy", "light"].map(
                (w) => (
                  <button
                    type="button"
                    key={w}
                    className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-body hover:bg-accent hover:text-accent-foreground transition-colors"
                    onClick={() => setQuery(w)}
                  >
                    {w}
                  </button>
                ),
              )}
            </div>
          </motion.div>
        ) : results.length === 0 ? (
          <motion.div
            key="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center gap-3"
            data-ocid="search.results_list"
          >
            <Search
              className="h-10 w-10 text-muted-foreground/30"
              strokeWidth={1}
            />
            <p className="font-display text-lg text-muted-foreground">
              No results found
            </p>
            <p className="font-body text-sm text-muted-foreground/70">
              Try a different word or phrase
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-1"
            data-ocid="search.results_list"
          >
            {results.map((result, idx) => (
              <motion.div
                key={`${result.book}-${result.chapter}-${result.verse}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.02, 0.3) }}
                data-ocid={`search.result.item.${idx + 1}`}
              >
                <button
                  type="button"
                  className={cn(
                    "w-full text-left group flex items-start gap-3 p-3 rounded-md transition-colors",
                    "hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  )}
                  onClick={() => handleResultClick(result)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-body text-xs font-semibold text-primary">
                        {result.book} {result.chapter}:{result.verse}
                      </span>
                    </div>
                    <p className="font-body text-sm text-foreground leading-relaxed line-clamp-3">
                      {highlightText(result.text, query)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground/40 flex-shrink-0 mt-1 group-hover:text-muted-foreground transition-colors" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
