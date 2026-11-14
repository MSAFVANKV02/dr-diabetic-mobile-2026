import GlucoMeterPage from "@/components/tabs/gluco-meter-page/GlucoMeterPage";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GlucoMeterScreen() {
  return (
    <SafeAreaView
      className="flex-1 bg-primary dark:bg-primary-800"
      edges={["top"]}
    >
      <StatusBar style="light" />
      <GlucoMeterPage />
    </SafeAreaView>
  );
}
