import { Tabs } from "expo-router";
import React from "react";
import { Platform, Text, View } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { useColorScheme } from "@/hooks/useColorScheme";

const HighlightedTabBarIcon = ({
  focused,
  children,
}: {
  focused: boolean;
  children: React.ReactNode;
}) => {
  return (
    <View
      style={[
        { alignItems: "center", justifyContent: "center" },
        focused && {
          backgroundColor: "#22394a",
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 6,
        },
      ]}
    >
      {children}
    </View>
  );
};

const TabLabel = ({ label, color }: { label: string; color: string }) => (
  <Text
    style={{
      fontSize: 12,
      fontWeight: "600",
      marginTop: 2,
      color,
    }}
  >
    {label}
  </Text>
);

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#14d2ebff",
        tabBarInactiveTintColor: "#b0c4d4",
        tabBarLabelStyle: { display: "none" },
        tabBarIconStyle: {
          marginBottom: 0,
        },
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: {
          backgroundColor: "#22394a",
          borderTopWidth: 0,
          height: 64,
          paddingBottom: Platform.OS === "ios" ? 18 : 8,
          paddingTop: 12,
          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowRadius: 8,
          elevation: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <HighlightedTabBarIcon focused={focused}>
              <IconSymbol size={18} name="house.fill" color={color} />
              <TabLabel label="Home" color={color} />
            </HighlightedTabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color, focused }) => (
            <HighlightedTabBarIcon focused={focused}>
              <IconSymbol size={18} name="cart" color={color} />
              <TabLabel label="Orders" color={color} />
            </HighlightedTabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="deliveries"
        options={{
          title: "Deliveries",
          tabBarIcon: ({ color, focused }) => (
            <HighlightedTabBarIcon focused={focused}>
              <IconSymbol size={18} name="car" color={color} />
              <TabLabel label="Deliveries" color={color} />
            </HighlightedTabBarIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <HighlightedTabBarIcon focused={focused}>
              <IconSymbol size={18} name="gear" color={color} />
              <TabLabel label="Settings" color={color} />
            </HighlightedTabBarIcon>
          ),
        }}
      />
    </Tabs>
  );
}
