import { useAppDispatch, useAppSelector } from "@/providers/redux/hook";
import { logoutUserAction } from "@/providers/redux/slices/authSlice";
import { appToast } from "@/utils/toast";
import { useQueryClient } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import React from "react";
import { ScrollView, View } from "react-native";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileInfoSection } from "./ProfileInfoSection";
import { ProfileLogoutCard } from "./ProfileLogoutCard";
import { ProfileMenuSection } from "./ProfileMenuSection";
import { ProfileSummaryCard } from "./ProfileSummaryCard";
import { formatRoleLabel } from "./utils/profileHelpers";

const ProfilePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const { IUserType: user, isLoading } = useAppSelector((state) => state.auth);
  const roleLabel = formatRoleLabel(user?.role);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUserAction()).unwrap();
      queryClient.clear();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      appToast.success({
        title: "Signed out",
        description: "You have been logged out safely.",
        persistOnNavigation: true,
      });
    } catch (err) {
      queryClient.clear();
      appToast.info({
        title: "Signed out",
        description:
          typeof err === "string"
            ? err
            : "Your session has been cleared.",
        persistOnNavigation: true,
      });
    }
  };

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-950">
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-28"
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader roleLabel={roleLabel} />

        <View className="px-4 -mt-5 gap-4">
          <ProfileSummaryCard user={user} />

          <ProfileInfoSection user={user} />

          <ProfileMenuSection />

          <ProfileLogoutCard
            isLoading={isLoading}
            onConfirmLogout={() => void handleLogout()}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfilePage;
