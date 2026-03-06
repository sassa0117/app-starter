import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { useSettingsStore } from "@/store/useSettingsStore";

export default function TabLayout() {
  const theme = useSettingsStore((s) => s.theme);

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.bg.primary },
        headerTintColor: theme.text.primary,
        tabBarStyle: {
          backgroundColor: theme.bg.tabBar,
          borderTopColor: "transparent",
        },
        tabBarActiveTintColor: theme.accent.sky,
        tabBarInactiveTintColor: theme.text.tertiary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="cog" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
