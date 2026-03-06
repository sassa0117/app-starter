import { View, Text, StyleSheet } from "react-native";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function AuthScreen() {
  const theme = useSettingsStore((s) => s.theme);

  return (
    <View style={[styles.container, { backgroundColor: theme.bg.primary }]}>
      <Text style={[styles.title, { color: theme.text.primary }]}>
        Authentication
      </Text>
      <Text style={[styles.subtitle, { color: theme.text.secondary }]}>
        Implement your auth flow here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
});
