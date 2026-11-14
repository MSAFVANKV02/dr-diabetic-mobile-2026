// components/tabs/gluco-meter-page/GlucoMeterHeader.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface GlucoMeterHeaderProps {
  onAddNew: () => void;
  totalCount: number;
}

export const GlucoMeterHeader: React.FC<GlucoMeterHeaderProps> = ({
  onAddNew,
  totalCount,
}) => {
  return (
    <View className="bg-primary dark:bg-primary-800 px-5 pt-6 pb-8 rounded-b-3xl shadow-sm">
      <View className="flex-row justify-between items-center">
        <View className="flex-1 pr-3">
          <View className="flex-row items-center gap-1.5 mb-1">
            <MaterialCommunityIcons
              name="water-check"
              size={16}
              color="#5EEAD4"
            />
            <Text className="text-primary-200 text-[11px] font-bold tracking-wider uppercase">
              GLUCOMETER LOGBOOK • {totalCount} LOGS
            </Text>
          </View>
          <Text className="text-white text-2xl font-bold">
            Blood Sugar Tracker
          </Text>
          <Text className="text-primary-100 text-xs mt-0.5">
            Monitor fasting, meal-time & nightly glucose trends
          </Text>
        </View>

        <TouchableOpacity
          onPress={onAddNew}
          activeOpacity={0.85}
          className="flex-row items-center bg-white px-3.5 py-2.5 rounded-xl gap-1.5 shadow-sm"
        >
          <Ionicons name="add-circle" size={18} color="#0D9488" />
          <Text className="text-primary-700 font-bold text-xs">Add Value</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};