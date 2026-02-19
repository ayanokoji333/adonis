import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AdonisTheme } from "../constants/AdonisTheme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: AdonisTheme.colors.background },
          animation: 'fade_from_bottom',
        }}
      />
    </>
  );
}
