import * as Haptics from "expo-haptics";
import { LogOut } from "lucide-react-native";
import React from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ProfileLogoutCardProps {
  isLoading: boolean;
  onConfirmLogout: () => void;
}

export const ProfileLogoutCard: React.FC<ProfileLogoutCardProps> = ({
  isLoading,
  onConfirmLogout,
}) => {
  const handlePress = () => {
    if (isLoading) return;

    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Are you sure you want to sign out of your account?",
      );
      if (confirmed) {
        onConfirmLogout();
      }
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: onConfirmLogout,
        },
      ],
    );
  };

  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-red-100 dark:border-red-900/60 shadow-sm">
      <TouchableOpacity
        disabled={isLoading}
        onPress={handlePress}
        activeOpacity={0.8}
        className={`h-12 flex-row items-center justify-center rounded-xl gap-2 border ${
          isLoading
            ? "bg-red-50/70 border-red-200 dark:bg-red-950/40 dark:border-red-900"
            : "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
        }`}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="#DC2626" />
        ) : (
          <LogOut size={18} color="#DC2626" />
        )}

        <Text className="text-sm font-bold text-red-600 dark:text-red-400">
          {isLoading ? "Signing out..." : "Sign Out"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};