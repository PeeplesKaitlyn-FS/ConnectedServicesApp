import { Stack } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";
import "../global.css";

export default function RootLayout() {
  useEffect(() => {
    // any splash or layout effects
  }, []);

  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="camera" options={{ title: "Camera & QR" }} />
      <Stack.Screen name="map" options={{ title: "Map" }} />
      <Stack.Screen name="profile" options={{ title: "Profile" }} />
    </Stack>
  );
}
