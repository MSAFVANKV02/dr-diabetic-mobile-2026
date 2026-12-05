// components/tabs/gluco-meter-page/GlucoActiveSummaryCard.tsx
import {
    getGlucoseStatus,
    GLUCO_SLOTS,
} from "@/schema/glucometer-schema";
import { IGlucometerRecord } from "@/types/glucometer/glucometer-records-types";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface GlucoActiveSummaryCardProps {
  activeDate: string;
  todayDate: string;
  selectedRecord: IGlucometerRecord | null;
  dayRecords: IGlucometerRecord[];
  onResetToToday: () => void;
  onEditRecord: (record: IGlucometerRecord) => void;
}

export const GlucoActiveSummaryCard: React.FC<GlucoActiveSummaryCardProps> = ({
  activeDate,
  todayDate,
  selectedRecord,
  dayRecords,
  onResetToToday,
  onEditRecord,
}) => {
  const isCustomRowSelected = selectedRecord !== null;
  const displayRecord = selectedRecord || dayRecords[0] || null;
  const status = displayRecord
    ? getGlucoseStatus(displayRecord.glucoseValue, displayRecord.period)
    : null;

  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Top Header & Reset Button */}
      <View className="flex-row justify-between items-center mb-3">
        <View className="flex-row items-center gap-2.5 flex-1">
          <View className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-950 items-center justify-center">
            <MaterialCommunityIcons
              name={
                isCustomRowSelected ? "eye-check-outline" : "calendar-today"
              }
              size={20}
              color="#0D9488"
            />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center gap-2">
              <Text className="text-base font-bold text-slate-900 dark:text-white">
                {isCustomRowSelected
                  ? `Selected Log (${activeDate})`
                  : activeDate === todayDate
                    ? "Today's Glucose Summary"
                    : `Results for ${activeDate}`}
              </Text>
            </View>
            <Text className="text-xs text-slate-500 dark:text-slate-400">
              {isCustomRowSelected
                ? "Viewing selected row from history table"
                : `${dayRecords.length} reading(s) recorded on ${activeDate}`}
            </Text>
          </View>
        </View>

        {isCustomRowSelected && (
          <TouchableOpacity
            onPress={onResetToToday}
            activeOpacity={0.8}
            className="flex-row items-center bg-primary-50 dark:bg-primary-950 border border-primary-300 dark:border-primary-700 px-3 py-1.5 rounded-xl gap-1"
          >
            <Ionicons name="refresh" size={14} color="#0D9488" />
            <Text className="text-primary-700 dark:text-primary-300 text-xs font-bold">
              Reset
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Main Highlighted Reading */}
      {displayRecord && status ? (
        <View className="bg-primary-50/70 dark:bg-slate-800/70 rounded-xl p-3.5 border border-primary-100 dark:border-slate-700 mb-3">
          <View className="flex-row justify-between items-center">
            <View>
              <View className="flex-row items-baseline gap-1.5">
                <Text className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">
                  {displayRecord.glucoseValue}
                </Text>
                <Text className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  mg/dL
                </Text>
              </View>
              <Text className="text-xs font-semibold text-slate-700 dark:text-slate-200 capitalize mt-1">
                {displayRecord.period} •{" "}
                {displayRecord.formatted?.time ||
                  displayRecord.inputValues?.time ||
                  displayRecord.readingTime}{" "}
                (
                {displayRecord.formatted?.date ||
                  displayRecord.inputValues?.date ||
                  displayRecord.readingDate}
                )
              </Text>
              {displayRecord.notes ? (
                <Text className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Note: {displayRecord.notes}
                </Text>
              ) : null}
            </View>

            <View className="items-end gap-2">
              <View
                className={`flex-row items-center px-2.5 py-1 rounded-full gap-1.5 ${status.badgeBg}`}
              >
                <View className={`w-2 h-2 rounded-full ${status.dotCol}`} />
                <Text className={`text-[11px] font-bold ${status.textCol}`}>
                  {status.label}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => onEditRecord(displayRecord)}
                className="flex-row items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              >
                <Ionicons name="create-outline" size={13} color="#0D9488" />
                <Text className="text-[11px] font-semibold text-primary-600 dark:text-primary-400">
                  Edit
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <View className="py-6 items-center justify-center bg-slate-50 dark:bg-slate-800/40 rounded-xl mb-3">
          <Text className="text-sm text-slate-500 dark:text-slate-400">
            No readings logged for this date yet.
          </Text>
        </View>
      )}

      {/* 5-Slot Period Breakdown for the Active Date */}
      <View>
        <Text className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
          {activeDate} Period Breakdown
        </Text>
        <View className="flex-row justify-between gap-1.5">
          {GLUCO_SLOTS.map((slot) => {
            const slotMatch = dayRecords.find(
              (r) => r.period?.toLowerCase() === slot.value,
            );
            const isHighlighted = Boolean(
              displayRecord && slotMatch && displayRecord._id === slotMatch._id,
            );

            return (
              <View
                key={slot.value}
                className={`flex-1 items-center py-2 px-1 rounded-xl border ${
                  isHighlighted
                    ? "bg-primary-100/80 dark:bg-primary-950 border-primary-500"
                    : slotMatch
                      ? "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                      : "bg-slate-50/40 dark:bg-slate-900 border-dashed border-slate-200 dark:border-slate-800"
                }`}
              >
                <Text className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 capitalize">
                  {slot.label}
                </Text>
                <Text
                  className={`text-sm font-extrabold mt-1 ${
                    slotMatch
                      ? "text-primary-700 dark:text-primary-300"
                      : "text-slate-300 dark:text-slate-600"
                  }`}
                >
                  {slotMatch ? `${slotMatch.glucoseValue}` : "--"}
                </Text>
                <Text className="text-[9px] text-slate-400">
                  {slotMatch
                    ? (
                        slotMatch.formatted?.time ||
                        slotMatch.inputValues?.time ||
                        slotMatch.readingTime ||
                        ""
                      ).replace(" ", "")
                    : "mg/dL"}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};
