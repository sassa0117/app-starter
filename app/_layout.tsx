import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { runMigrations } from "@/db/migrations";
import { seedData } from "@/db/seed";
import { useSettingsStore } from "@/store/useSettingsStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const theme = useSettingsStore((s) => s.theme);
  const loadSettings = useSettingsStore((s) => s.loadSettings);

  useEffect(() => {
    (async () => {
      await runMigrations();
      await seedData();
      await loadSettings();
      setReady(true);
      SplashScreen.hideAsync();
    })();
  }, []);

  if (!ready) return null;

  const isDark = theme.bg.primary.startsWith("#1") || theme.bg.primary.startsWith("#0");

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.bg.primary },
        }}
      />
    </>
  );
}
