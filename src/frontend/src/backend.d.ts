import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface HistoryEntry {
    book: string;
    timestamp: Time;
    chapter: bigint;
}
export interface Highlight {
    verse: bigint;
    book: string;
    color: string;
    chapter: bigint;
}
export interface Bookmark {
    verse: bigint;
    book: string;
    text: string;
    chapter: bigint;
}
export interface UserProfile {
    name: string;
}
export interface Note {
    verse: bigint;
    book: string;
    noteText: string;
    chapter: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBookmark(book: string, chapter: bigint, verse: bigint, text: string): Promise<void>;
    addHighlight(book: string, chapter: bigint, verse: bigint, color: string): Promise<void>;
    addHistoryEntry(book: string, chapter: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteBookmark(book: string, chapter: bigint, verse: bigint): Promise<void>;
    deleteHighlight(book: string, chapter: bigint, verse: bigint): Promise<void>;
    deleteNote(book: string, chapter: bigint, verse: bigint): Promise<void>;
    getBookmarks(): Promise<Array<Bookmark>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getHighlights(): Promise<Array<Highlight>>;
    getNotes(): Promise<Array<Note>>;
    getRecentHistory(): Promise<Array<HistoryEntry>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveNote(book: string, chapter: bigint, verse: bigint, noteText: string): Promise<void>;
    updateNote(book: string, chapter: bigint, verse: bigint, noteText: string): Promise<void>;
}
