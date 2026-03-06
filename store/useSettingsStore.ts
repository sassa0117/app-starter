import { create } from "zustand";
import { Themes, type ThemeKey, type Theme } from "@/constants/Colors";
import { db } from "@/db/client";
import { sql } from "drizzle-orm";

interface SettingsState {
  themeKey: ThemeKey;
  theme: Theme;
  setTheme: (key: ThemeKey) => void;
  loadSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  themeKey: "pastel-sky",
  theme: Themes["pastel-sky"],

  setTheme: (key: ThemeKey) => {
    set({ themeKey: key, theme: Themes[key] });
    db.run(sql`
      INSERT OR REPLACE INTO app_settings (key, value, updated_at)
      VALUES ('theme', ${key}, ${Date.now()})
    `);
  },

  loadSettings: async () => {
    const result = await db.get<{ value: string }>(
      sql`SELECT value FROM app_settings WHERE key = 'theme'`
    );
    if (result && result.value in Themes) {
      const key = result.value as ThemeKey;
      set({ themeKey: key, theme: Themes[key] });
    }
  },
}));
