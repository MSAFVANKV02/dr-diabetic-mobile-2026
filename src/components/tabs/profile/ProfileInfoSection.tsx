import { IUserType } from "@/providers/redux/slices/authSlice";
import {
  Calendar,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";
import {
  buildPersonalInfoItems,
  type ProfileInfoIconKey,
  type ProfileInfoItem,
} from "./utils/profileHelpers";

const ICON_MAP: Record<ProfileInfoIconKey, typeof User> = {
  user: User,
  mail: Mail,
  phone: Phone,
  calendar: Calendar,
  shield: ShieldCheck,
};

function ProfileInfoRow({
  item,
  isLast,
}: {
  item: ProfileInfoItem;
  isLast: boolean;
}) {
  const Icon = ICON_MAP[item.icon];

  return (
    <View
      className={`flex-row items-center py-3 ${
        !isLast ? "border-b border-slate-100 dark:border-slate-800" : ""
      }`}
    >
      <View className="w-9 h-9 rounded-xl bg-primary-50 dark:bg-primary-950 items-center justify-center mr-3">
        <Icon size={17} color="#0D9488" />
      </View>

      <View className="flex-1">
        <Text className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
          {item.label}
        </Text>
        <Text
          numberOfLines={1}
          className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-0.5"
        >
          {item.value}
        </Text>
      </View>
    </View>
  );
}

interface ProfileInfoSectionProps {
  user: IUserType | null;
}

export const ProfileInfoSection: React.FC<ProfileInfoSectionProps> = ({
  user,
}) => {
  const items = buildPersonalInfoItems(user);

  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
      <Text className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
        Personal Information
      </Text>

      {items.map((item, idx) => (
        <ProfileInfoRow
          key={item.id}
          item={item}
          isLast={idx === items.length - 1}
        />
      ))}
    </View>
  );
};
