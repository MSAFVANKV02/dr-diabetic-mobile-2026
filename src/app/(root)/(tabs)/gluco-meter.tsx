import GlucoMeterPage from "@/components/tabs/gluco-meter-page/GlucoMeterPage";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GlucoMeterScreen() {
  return (
    <View>
      <SafeAreaView>
        <GlucoMeterPage />
      </SafeAreaView>
    </View>
  );
}
