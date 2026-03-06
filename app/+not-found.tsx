import { View, Text, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function NotFoundScreen() {
  const theme = useSettingsStore((s) => s.theme);

  return (
    <>
      <Stack.Screen options={{ title: "Not Found" }} />
      <View style={[styles.container, { backgroundColor: theme.bg.primary }]}>
        <Text style={[styles.title, { color: theme.text.primary }]}>
          This screen doesn't exist.
        </Text>
        <Link href="/" style={[styles.link, { color: theme.accent.sky }]}>
          Go to home screen
        </Link>
      </View>
    </>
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
    fontSize: 20,
    fontWeight: "bold",
  },
  link: {
    marginTop: 16,
    fontSize: 16,
  },
});
