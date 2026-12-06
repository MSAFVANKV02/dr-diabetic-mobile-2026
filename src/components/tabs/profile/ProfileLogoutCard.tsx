import { ConfirmDialog } from "@/components/global/Dialogs/ConfirmDialog";
import { LogOut } from "lucide-react-native";
import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

interface ProfileLogoutCardProps {
  isLoading: boolean;
  onConfirmLogout: () => void | Promise<void>;
}

export const ProfileLogoutCard: React.FC<ProfileLogoutCardProps> = ({
  isLoading,
  onConfirmLogout,
}) => {
  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-red-100 dark:border-red-900/60 shadow-sm">
      <ConfirmDialog
        variant="danger"
        iconName="log-out-outline"
        title="Sign Out"
        description="Are you sure you want to sign out of your account?"
        confirmText="Sign Out"
        cancelText="Cancel"
        isLoading={isLoading}
        disabled={isLoading}
        onConfirm={onConfirmLogout}
        trigger={
          <TouchableOpacity
            disabled={isLoading}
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
        }
      />
    </View>
  );
};