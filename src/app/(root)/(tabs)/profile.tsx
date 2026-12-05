import ProfilePage from "@/components/tabs/profile/ProfilePage";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView
      className="flex-1 bg-primary dark:bg-primary-800"
      edges={["top"]}
    >
      <StatusBar style="light" />
      <ProfilePage />
    </SafeAreaView>
  );
}
