import { useCallback, useState } from "react";

const STORAGE_KEY = "bible-highlights";

type HighlightMap = Record<string, string>;

function loadHighlights(): HighlightMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveHighlights(map: HighlightMap) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function useHighlights() {
  const [highlights, setHighlights] = useState<HighlightMap>(loadHighlights);

  const getHighlight = useCallback(
    (book: string, chapter: number, verse: number): string | undefined => {
      return highlights[`${book}:${chapter}:${verse}`];
    },
    [highlights],
  );

  const setHighlight = useCallback(
    (book: string, chapter: number, verse: number, color: string) => {
      setHighlights((prev) => {
        const next = { ...prev, [`${book}:${chapter}:${verse}`]: color };
        saveHighlights(next);
        return next;
      });
    },
    [],
  );

  const removeHighlight = useCallback(
    (book: string, chapter: number, verse: number) => {
      setHighlights((prev) => {
        const next = { ...prev };
        delete next[`${book}:${chapter}:${verse}`];
        saveHighlights(next);
        return next;
      });
    },
    [],
  );

  return { getHighlight, setHighlight, removeHighlight };
}
