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
import ReduxProviders from "@/providers/redux/ReduxProviders";
import "react-native-reanimated";
import "../global.css";
import AppToast from "@/components/ui/toast/ToastHost";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loaded] = useFonts({
    SpaceMono: require("../../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ReduxProviders>
        <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
          <ReactQueryClientProvider>
            <AuthGuard />
            <Slot screenOptions={{ headerShown: false }} />
            <StatusBar style="auto" />
          </ReactQueryClientProvider>
        </ThemeProvider>
      </ReduxProviders>

      <AppToast />
    </GestureHandlerRootView>
  );
}