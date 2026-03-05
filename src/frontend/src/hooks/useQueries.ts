import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Bookmark } from "../backend.d";
import { useActor } from "./useActor";

export function useBookmarks() {
  const { actor, isFetching } = useActor();
  return useQuery<Bookmark[]>({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBookmarks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBookmark() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      book,
      chapter,
      verse,
      note,
    }: {
      book: string;
      chapter: number;
      verse: number;
      note?: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.addBookmark(book, BigInt(chapter), BigInt(verse), note ?? "");
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });
}

export function useDeleteBookmark() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      book,
      chapter,
      verse,
    }: {
      book: string;
      chapter: number;
      verse: number;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.deleteBookmark(book, BigInt(chapter), BigInt(verse));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });
}

export function useAddHistory() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      book,
      chapter,
    }: {
      book: string;
      chapter: number;
    }) => {
      if (!actor) return;
      await actor.addHistoryEntry(book, BigInt(chapter));
    },
  });
}
