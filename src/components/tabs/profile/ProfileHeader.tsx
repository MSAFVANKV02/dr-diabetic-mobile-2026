import { UserCheck } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

interface ProfileHeaderProps {
  roleLabel: string;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ roleLabel }) => {
  return (
    <View className="bg-primary dark:bg-primary-800 px-5 pt-6 pb-10 rounded-b-3xl shadow-sm">
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <View className="flex-row items-center gap-1.5 mb-1">
            <UserCheck size={15} color="#5EEAD4" />
            <Text className="text-primary-200 text-[11px] font-bold tracking-wider uppercase">
              {roleLabel} ACCOUNT
            </Text>
          </View>
          <Text className="text-white text-2xl font-bold">My Profile</Text>
          <Text className="text-primary-100 text-xs mt-0.5">
            Manage your personal health profile & session
          </Text>
        </View>
      </View>
    </View>
  );
};
