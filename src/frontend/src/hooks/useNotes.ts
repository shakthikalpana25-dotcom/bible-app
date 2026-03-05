import { useCallback, useState } from "react";

const STORAGE_KEY = "bible-notes";

type NoteMap = Record<string, string>;

function loadNotes(): NoteMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveNotes(map: NoteMap) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function useNotes() {
  const [notes, setNotes] = useState<NoteMap>(loadNotes);

  const getNote = useCallback(
    (book: string, chapter: number, verse: number): string | undefined => {
      return notes[`${book}:${chapter}:${verse}`];
    },
    [notes],
  );

  const setNote = useCallback(
    (book: string, chapter: number, verse: number, text: string) => {
      setNotes((prev) => {
        const next = { ...prev, [`${book}:${chapter}:${verse}`]: text };
        saveNotes(next);
        return next;
      });
    },
    [],
  );

  const removeNote = useCallback(
    (book: string, chapter: number, verse: number) => {
      setNotes((prev) => {
        const next = { ...prev };
        delete next[`${book}:${chapter}:${verse}`];
        saveNotes(next);
        return next;
      });
    },
    [],
  );

  return { getNote, setNote, removeNote };
}
