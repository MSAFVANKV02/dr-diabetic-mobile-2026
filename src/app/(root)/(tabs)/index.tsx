// index.tsx
import HomeScreen from "@/components/home/HomeScreen";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      className="flex-1 bg-primary dark:bg-primary-800"
      edges={["top"]}
    >
      <StatusBar style="light" />
      <HomeScreen />
    </SafeAreaView>
  );
}
