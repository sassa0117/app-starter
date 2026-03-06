import { View, Text, StyleSheet, Pressable } from "react-native";
import * as Haptics from "expo-haptics";
import { useSettingsStore } from "@/store/useSettingsStore";
import { Themes, type ThemeKey } from "@/constants/Colors";

const themeLabels: Record<ThemeKey, string> = {
  "pastel-sky": "Pastel Sky",
  "warm-natural": "Warm Natural",
  "cool-dark": "Cool Dark",
};

export default function SettingsScreen() {
  const theme = useSettingsStore((s) => s.theme);
  const themeKey = useSettingsStore((s) => s.themeKey);
  const setTheme = useSettingsStore((s) => s.setTheme);

  const handleThemeChange = (key: ThemeKey) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTheme(key);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg.primary }]}>
      <Text style={[styles.sectionTitle, { color: theme.text.primary }]}>
        Theme
      </Text>
      {(Object.keys(Themes) as ThemeKey[]).map((key) => {
        const isActive = key === themeKey;
        const t = Themes[key];
        return (
          <Pressable
            key={key}
            style={[
              styles.themeOption,
              {
                backgroundColor: theme.bg.card,
                borderColor: isActive ? theme.accent.sky : "transparent",
                borderWidth: 2,
              },
            ]}
            onPress={() => handleThemeChange(key)}
          >
            <View style={styles.themePreview}>
              {[t.accent.gold, t.accent.mint, t.accent.lavender, t.accent.coral, t.accent.sky].map(
                (color, i) => (
                  <View
                    key={i}
                    style={[styles.colorDot, { backgroundColor: color }]}
                  />
                )
              )}
            </View>
            <Text style={[styles.themeLabel, { color: theme.text.primary }]}>
              {themeLabels[key]}
            </Text>
            {isActive && (
              <Text style={[styles.activeLabel, { color: theme.accent.sky }]}>
                Active
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  themeOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  themePreview: {
    flexDirection: "row",
    gap: 6,
    marginRight: 12,
  },
  colorDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  activeLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
});
