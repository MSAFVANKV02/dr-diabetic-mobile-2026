// components/tabs/gluco-meter-page/GlucoHistoryTable.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { getGlucoseStatus } from "@/schema/glucometer-schema";
import { IGlucometerRecord } from "@/types/glucometer/glucometer-records-types";

interface GlucoHistoryTableProps {
  records: IGlucometerRecord[];
  selectedRowId: string | null;
  onSelectRow: (record: IGlucometerRecord) => void;
  onResetSelection: () => void;
  onEdit: (record: IGlucometerRecord) => void;
  onDelete: (id: string) => void;
}

export const GlucoHistoryTable: React.FC<GlucoHistoryTableProps> = ({
  records,
  selectedRowId,
  onSelectRow,
  onResetSelection,
  onEdit,
  onDelete,
}) => {
  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm mb-6">
      {/* Table Section Header */}
      <View className="p-4 border-b border-slate-200 dark:border-slate-800 flex-row justify-between items-center">
        <View>
          <Text className="text-base font-bold text-slate-900 dark:text-white">
            All Glucometer Records
          </Text>
          <Text className="text-xs text-slate-500 dark:text-slate-400">
            Tap any row to inspect in the main summary above
          </Text>
        </View>

        {selectedRowId && (
          <TouchableOpacity
            onPress={onResetSelection}
            className="flex-row items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg"
          >
            <Ionicons name="sync-outline" size={13} color="#0D9488" />
            <Text className="text-xs font-semibold text-primary-600 dark:text-primary-400">
              Reset View
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Responsive Horizontal Wrapper for Smaller Screens */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="min-w-full w-[410px]">
          {/* Table Header Row */}
          <View className="flex-row bg-primary-50 dark:bg-slate-800/90 py-3 px-3 border-b border-slate-200 dark:border-slate-800">
            <Text className="w-[28%] text-[11px] font-bold uppercase text-primary-800 dark:text-primary-300">
              Date & Time
            </Text>
            <Text className="w-[22%] text-[11px] font-bold uppercase text-primary-800 dark:text-primary-300">
              Period
            </Text>
            <Text className="w-[26%] text-[11px] font-bold uppercase text-primary-800 dark:text-primary-300">
              Result
            </Text>
            <Text className="w-[24%] text-[11px] font-bold uppercase text-right text-primary-800 dark:text-primary-300 pr-1">
              Actions
            </Text>
          </View>

          {/* Table Body Rows */}
          {records.length === 0 ? (
            <View className="py-10 items-center justify-center">
              <Text className="text-sm text-slate-400">
                No glucometer readings available.
              </Text>
            </View>
          ) : (
            records.map((item, idx) => {
              const isSelected = item._id === selectedRowId;
              const status = getGlucoseStatus(item.glucoseValue, item.period);

              return (
                <Pressable
                  key={item._id}
                  onPress={() => onSelectRow(item)}
                  className={`flex-row items-center py-3 px-3 border-b border-slate-100 dark:border-slate-800/70 ${
                    isSelected
                      ? "bg-primary-100/70 dark:bg-primary-950/60"
                      : idx % 2 === 0
                      ? "bg-white dark:bg-slate-900"
                      : "bg-slate-50/50 dark:bg-slate-900/50"
                  }`}
                >
                  {/* Col 1: Date & Time */}
                  <View className="w-[28%] pr-1">
                    <View className="flex-row items-center gap-1">
                      {isSelected && (
                        <View className="w-1.5 h-4 rounded-full bg-primary" />
                      )}
                      <Text className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {item.formatted?.date ||
                          item.inputValues?.date ||
                          item.readingDate}
                      </Text>
                    </View>
                    <Text className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.formatted?.time ||
                        item.inputValues?.time ||
                        item.readingTime}
                    </Text>
                  </View>

                  {/* Col 2: Period Badge */}
                  <View className="w-[22%] pr-1">
                    <View className="self-start px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
                      <Text className="text-[11px] font-semibold capitalize text-slate-700 dark:text-slate-300">
                        {item.period}
                      </Text>
                    </View>
                  </View>

                  {/* Col 3: Glucose Value + Status */}
                  <View className="w-[26%] pr-1">
                    <View className="flex-row items-baseline gap-1">
                      <Text className="text-sm font-extrabold text-primary-700 dark:text-primary-400">
                        {item.glucoseValue}
                      </Text>
                      <Text className="text-[10px] text-slate-400">mg/dL</Text>
                    </View>
                    <View className="flex-row items-center gap-1 mt-0.5">
                      <View
                        className={`w-1.5 h-1.5 rounded-full ${status.dotCol}`}
                      />
                      <Text className={`text-[10px] font-medium ${status.textCol}`}>
                        {status.label}
                      </Text>
                    </View>
                  </View>

                  {/* Col 4: Edit & Delete Buttons */}
                  <View className="w-[24%] flex-row justify-end items-center gap-2">
                    <TouchableOpacity
                      onPress={(e) => {
                        e.stopPropagation();
                        onEdit(item);
                      }}
                      className="w-8 h-8 rounded-lg bg-secondary-50 dark:bg-secondary-950 items-center justify-center border border-secondary-200 dark:border-secondary-700"
                    >
                      <MaterialCommunityIcons
                        name="pencil-outline"
                        size={16}
                        color="#0284C7"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={(e) => {
                        e.stopPropagation();
                        onDelete(item._id);
                      }}
                      className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950 items-center justify-center border border-red-200 dark:border-red-800"
                    >
                      <MaterialCommunityIcons
                        name="trash-can-outline"
                        size={16}
                        color="#DC2626"
                      />
                    </TouchableOpacity>
                  </View>
                </Pressable>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
};