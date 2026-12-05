import { IUserType } from "@/providers/redux/slices/authSlice";
import React from "react";
import { Text, View } from "react-native";
import {
  formatAgeDisplay,
  formatRoleLabel,
  formatUserField,
  getAccountStatusMeta,
  getUserInitials,
} from "./utils/profileHelpers";

interface ProfileSummaryCardProps {
  user: IUserType | null;
}

export const ProfileSummaryCard: React.FC<ProfileSummaryCardProps> = ({
  user,
}) => {
  const initials = getUserInitials(user?.fullName);
  const displayName = formatUserField(user?.fullName, "DR Diabetic User");
  const contactSubtitle =
    user?.email?.trim() || formatUserField(user?.phone, "No contact added");
  const status = getAccountStatusMeta(user?.isActive);
  const roleLabel = formatRoleLabel(user?.role);

  const summaryStats = [
    { label: "Age", value: formatAgeDisplay(user?.age) },
    { label: "Role", value: roleLabel },
    { label: "Status", value: status.label },
  ];

  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
      <View className="flex-row items-center gap-3.5">
        <View className="w-16 h-16 rounded-2xl bg-primary-100 dark:bg-primary-950 border border-primary-200 dark:border-primary-800 items-center justify-center">
          <Text className="text-xl font-extrabold text-primary-700 dark:text-primary-300">
            {initials}
          </Text>
        </View>

        <View className="flex-1">
          <View className="flex-row items-center justify-between gap-2">
            <Text
              numberOfLines={1}
              className="flex-1 text-lg font-extrabold text-slate-900 dark:text-white"
            >
              {displayName}
            </Text>

            <View
              className={`flex-row items-center px-2.5 py-1 rounded-full gap-1.5 ${status.badgeClass}`}
            >
              <View className={`w-2 h-2 rounded-full ${status.dotClass}`} />
              <Text className={`text-[11px] font-bold ${status.textClass}`}>
                {status.label}
              </Text>
            </View>
          </View>

          <Text
            numberOfLines={1}
            className="text-xs text-slate-500 dark:text-slate-400 mt-0.5"
          >
            {contactSubtitle}
          </Text>

          <View className="self-start mt-2 px-2.5 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950 border border-primary-100 dark:border-primary-800">
            <Text className="text-[11px] font-semibold text-primary-700 dark:text-primary-300">
              {roleLabel}
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row gap-2 mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800">
        {summaryStats.map((stat) => (
          <View
            key={stat.label}
            className="flex-1 items-center py-2 px-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800"
          >
            <Text className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {stat.label}
            </Text>
            <Text
              numberOfLines={1}
              className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-0.5"
            >
              {stat.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
