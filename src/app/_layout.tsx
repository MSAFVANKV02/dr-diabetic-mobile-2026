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
import { Platform, View } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loaded] = useFonts({
    SpaceMono: require("../../assets/fonts/SpaceMono-Regular.ttf"),
  });

  const isWeb = Platform.OS === "web";

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ReduxProviders>
        {/* <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}> */}
        <ReactQueryClientProvider>
          <AuthGuard />
          <View
            className={`flex-1 ${
              isWeb
                ? "w-full max-w-screen-sm mx-auto bg-white overflow-hidden border border-gray-100"
                : ""
            }`}
          >
            <Slot screenOptions={{ headerShown: false }} />
          </View>
          <StatusBar style="auto" />
        </ReactQueryClientProvider>
        {/* </ThemeProvider> */}
      </ReduxProviders>

      <AppToast />
    </GestureHandlerRootView>
  );
}
