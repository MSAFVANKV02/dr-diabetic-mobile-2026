import Constants from "expo-constants";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import {
  Activity,
  ChevronRight,
  Droplet,
  Info,
} from "lucide-react-native";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

interface MenuRowItem {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Droplet;
  iconBgClass: string;
  iconColor: string;
  rightText?: string;
  onPress?: () => void;
}

function ProfileMenuRow({
  item,
  isLast,
}: {
  item: MenuRowItem;
  isLast: boolean;
}) {
  const Icon = item.icon;
  const Container = item.onPress ? TouchableOpacity : View;

  return (
    <Container
      {...(item.onPress
        ? {
            onPress: item.onPress,
            activeOpacity: 0.75,
          }
        : {})}
      className={`flex-row items-center py-3 ${
        !isLast ? "border-b border-slate-100 dark:border-slate-800" : ""
      }`}
    >
      <View
        className={`w-9 h-9 rounded-xl items-center justify-center mr-3 ${item.iconBgClass}`}
      >
        <Icon size={17} color={item.iconColor} />
      </View>

      <View className="flex-1">
        <Text className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {item.title}
        </Text>
        <Text className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
          {item.subtitle}
        </Text>
      </View>

      {item.rightText ? (
        <Text className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {item.rightText}
        </Text>
      ) : (
        <ChevronRight size={17} color="#94A3B8" />
      )}
    </Container>
  );
}

export const ProfileMenuSection: React.FC = () => {
  const router = useRouter();
  const appVersion = Constants.expoConfig?.version || "1.0.0";

  const items: MenuRowItem[] = [
    {
      id: "glucometer",
      title: "Glucometer Logbook",
      subtitle: "Review your blood sugar history & readings",
      icon: Droplet,
      iconBgClass: "bg-primary-50 dark:bg-primary-950",
      iconColor: "#0D9488",
      onPress: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push("/(tabs)/gluco-meter");
      },
    },
    {
      id: "targets",
      title: "Glucose Target Guide",
      subtitle: "Fasting ≤ 130 mg/dL • Post-meal ≤ 160 mg/dL",
      icon: Activity,
      iconBgClass: "bg-secondary-50 dark:bg-secondary-950",
      iconColor: "#0284C7",
      onPress: () => {
        Haptics.selectionAsync();
        Alert.alert(
          "Glucose Target Reference",
          "• Low (Hypo): Below 70 mg/dL\n• Fasting Target: 70 – 130 mg/dL\n• Non-Fasting Target: 70 – 160 mg/dL\n\nConsult your doctor for personalized clinical targets.",
        );
      },
    },
    {
      id: "version",
      title: "App Version",
      subtitle: "DR Diabetic Mobile",
      icon: Info,
      iconBgClass: "bg-slate-100 dark:bg-slate-800",
      iconColor: "#64748B",
      rightText: `v${appVersion}`,
    },
  ];

  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
      <Text className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
        Health & App
      </Text>

      {items.map((item, idx) => (
        <ProfileMenuRow
          key={item.id}
          item={item}
          isLast={idx === items.length - 1}
        />
      ))}
    </View>
  );
};
