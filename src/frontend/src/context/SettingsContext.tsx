import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";

export interface Settings {
  userName: string;
  userAge: string;
  favCharacter: string;
  chibisEnabled: boolean;
  pageTurnEnabled: boolean;
  musicEnabled: boolean;
  musicVolume: number;
}

const DEFAULT_SETTINGS: Settings = {
  userName: "",
  userAge: "",
  favCharacter: "Jesus",
  chibisEnabled: true,
  pageTurnEnabled: true,
  musicEnabled: false,
  musicVolume: 40,
};

const STORAGE_KEY = "bible-settings";

interface SettingsContextValue {
  settings: Settings;
  updateSettings: (partial: Partial<Settings>) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...DEFAULT_SETTINGS, ...parsed };
      }
    } catch {
      // ignore parse errors
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore write errors
    }
  }, [settings]);

  const updateSettings = (partial: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
