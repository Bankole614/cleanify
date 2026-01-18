import { Stack } from "expo-router";
import { AppProvider } from "@/contexts/AppContext";

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="add-job" />
        <Stack.Screen name="technician" />
        <Stack.Screen name="modal" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
      </Stack>
    </AppProvider>
  );
}
