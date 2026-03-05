import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";

interface ReaderState {
  book: string;
  chapter: number;
  highlightedVerse: number | null;
}

interface ReaderContextValue extends ReaderState {
  navigate: (book: string, chapter: number, verse?: number) => void;
  setHighlightedVerse: (verse: number | null) => void;
}

const ReaderContext = createContext<ReaderContextValue | null>(null);

export function ReaderProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ReaderState>({
    book: "Genesis",
    chapter: 1,
    highlightedVerse: null,
  });

  const navigate = useCallback(
    (book: string, chapter: number, verse?: number) => {
      setState({ book, chapter, highlightedVerse: verse ?? null });
    },
    [],
  );

  const setHighlightedVerse = useCallback((verse: number | null) => {
    setState((prev) => ({ ...prev, highlightedVerse: verse }));
  }, []);

  return (
    <ReaderContext.Provider value={{ ...state, navigate, setHighlightedVerse }}>
      {children}
    </ReaderContext.Provider>
  );
}

export function useReader() {
  const ctx = useContext(ReaderContext);
  if (!ctx) throw new Error("useReader must be used within ReaderProvider");
  return ctx;
}
