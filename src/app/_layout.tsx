import { useColorScheme } from "@/hooks/useColorScheme";
import AuthGuard from "@/providers/AuthGuard";
import { ReactQueryClientProvider } from "@/providers/ReactQueryProvider";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";

import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { toastConfig } from "@/components/ui/toast/toastConfig";
import ReduxProviders from "@/providers/redux/ReduxProviders";
import "react-native-reanimated";
import Toast from "react-native-toast-message";
import "../global.css";
import ToastHost from "@/components/ui/toast/ToastHost";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loaded] = useFonts({
    SpaceMono: require("../../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) return null;

  return (
    <ReduxProviders>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <ReactQueryClientProvider>
            <AuthGuard />

            <Slot
              screenOptions={{
                headerShown: false,
              }}
            />
            {/* <Toast config={toastConfig} /> */}

            <StatusBar style="auto" />

            <ToastHost />
          </ReactQueryClientProvider>
        </GestureHandlerRootView>
      </ThemeProvider>
    </ReduxProviders>
  );
}
