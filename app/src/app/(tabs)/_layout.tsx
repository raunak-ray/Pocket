import { useColor } from "@/hooks/useColor";
import { Tabs } from "expo-router";
import { ArrowLeftRight, ChartPie, House, Settings } from "lucide-react-native";

export default function TabsLayout() {
  const background = useColor("secondary");
  const active = useColor("primary");
  const inactive = useColor("mutedForeground");
  const border = useColor("border");

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: background,
          borderColor: border,
        },
        tabBarActiveTintColor: active,
        tabBarInactiveTintColor: inactive,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color, size }) => <House size={size} color={color} />,
          title: "Home",
        }}
      />

      <Tabs.Screen
        name="transactions"
        options={{
          tabBarIcon: ({ color, size }) => (
            <ArrowLeftRight size={size} color={color} />
          ),
          title: "Transactions",
        }}
      />

      <Tabs.Screen
        name="analytics"
        options={{
          tabBarIcon: ({ color, size }) => (
            <ChartPie size={size} color={color} />
          ),
          title: "Analytics",
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Settings size={size} color={color} />
          ),
          title: "Settings",
        }}
      />
    </Tabs>
  );
}
