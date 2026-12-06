// components/tabs/gluco-meter-page/list-section/GlucoHistoryTable.tsx
import {
  computeDateRangeFromFilter,
  DateRangeSelection,
  MonthYearFilterDropdown,
  MonthYearFilterValue,
} from "@/components/ui/MonthYearFilterDropdown";
import { getGlucoseStatus } from "@/schema/glucometer-schema";
import { IGlucometerRecord } from "@/types/glucometer/glucometer-records-types";
import { useSearchStore } from "@/utils/search/handleSearchStore";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";

interface GlucoHistoryTableProps {
  records: IGlucometerRecord[];
  selectedRowId: string | null;
  onSelectRow: (record: IGlucometerRecord) => void;
  onResetSelection: () => void;
  onEdit: (record: IGlucometerRecord) => void;
  onDelete: (id: string) => void;
}

/** Helper to get today's default { month, year } filter */
const getDefaultCurrentMonthYear = (): MonthYearFilterValue => {
  const now = new Date();
  return { month: now.getMonth(), year: now.getFullYear() };
};

export const GlucoHistoryTable: React.FC<GlucoHistoryTableProps> = ({
  records,
  selectedRowId,
  onSelectRow,
  onResetSelection,
  onEdit,
  onDelete,
}) => {
  // Default filter: current month + current year
  const [filterValue, setFilterValue] = useState<MonthYearFilterValue>(
    getDefaultCurrentMonthYear,
  );

  // Zustand search/date filter store
  const { dateRange, setDate, getFilteredData } = useSearchStore();

  // Reset filter back to current month & year (and sync useSearchStore)
  const handleResetFilter = useCallback(() => {
    const defaultFilter = getDefaultCurrentMonthYear();
    setFilterValue(defaultFilter);
    setDate(computeDateRangeFromFilter(defaultFilter));
  }, [setDate]);

  // Sync initial current month & year range to store on mount; clear on unmount
  useEffect(() => {
    handleResetFilter();

    return () => {
      setDate(null);
    };
  }, [handleResetFilter, setDate]);

  // Check if current filter differs from default (current month + current year)
  const isCustomFilterActive = useMemo(() => {
    const def = getDefaultCurrentMonthYear();
    return filterValue.month !== def.month || filterValue.year !== def.year;
  }, [filterValue]);

  // Apply updated Month/Year range into useSearchStore
  const handleFilterChange = (
    nextValue: MonthYearFilterValue,
    range: DateRangeSelection,
  ) => {
    setFilterValue(nextValue);
    setDate(range.startDate && range.endDate ? range : null);
  };

  // Available dates for dynamic Year dropdown options
  const availableDates = useMemo(
    () => records.map((item) => item.readingDate || item.inputValues?.date),
    [records],
  );

  // Filter table rows through useSearchStore
  const filteredRecords = useMemo(
    () =>
      getFilteredData({
        data: records,
        dateKey: "readingDate",
      }),
    [records, dateRange, getFilteredData],
  );

  return (
    <View className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm mb-6">
      {/* Table Header & Separate Month / Year Dropdowns */}
      <View className="p-4 border-b border-slate-200 dark:border-slate-800 gap-2.5">
        <View className="flex-row justify-between items-center gap-2">
          <View className="flex-1">
            <Text className="text-base font-bold text-slate-900 dark:text-white">
              Glucometer Records ({filteredRecords.length})
            </Text>
            <Text className="text-xs text-slate-500 dark:text-slate-400">
              Tap any row to inspect above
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

        {/* Separate Month + Year + All Data Filter Bar + Reset Button */}
        <View className="flex-row items-center justify-between gap-2 flex-wrap">
          <MonthYearFilterDropdown
            value={filterValue}
            availableDates={availableDates}
            onChange={handleFilterChange}
          />

          {isCustomFilterActive && (
            <TouchableOpacity
              onPress={handleResetFilter}
              activeOpacity={0.8}
              className="flex-row items-center gap-1 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 px-2.5 py-1.5 rounded-xl"
            >
              <Ionicons name="refresh-outline" size={13} color="#DC2626" />
              <Text className="text-xs font-bold text-red-600 dark:text-red-400">
                Reset
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Full-Width Responsive Table */}
      <View className="w-full">
        <View className="flex-row items-center bg-primary-50 dark:bg-slate-800/90 py-3 px-3 border-b border-slate-200 dark:border-slate-800">
          <Text className="flex-[1.2] text-[10px] sm:text-[11px] font-bold uppercase text-primary-800 dark:text-primary-300">
            Date & Time
          </Text>
          <Text className="flex-1 text-[10px] sm:text-[11px] font-bold uppercase text-primary-800 dark:text-primary-300">
            Period
          </Text>
          <Text className="flex-[1.1] text-[10px] sm:text-[11px] font-bold uppercase text-primary-800 dark:text-primary-300">
            Result
          </Text>
          <Text className="w-[72px] text-[10px] sm:text-[11px] font-bold uppercase text-right text-primary-800 dark:text-primary-300 pr-1">
            Actions
          </Text>
        </View>

        {filteredRecords.length === 0 ? (
          <View className="py-10 px-4 items-center justify-center gap-2.5">
            <Text className="text-sm font-medium text-slate-400 text-center">
              No glucometer readings found for this period.
            </Text>

            {isCustomFilterActive && (
              <TouchableOpacity
                onPress={handleResetFilter}
                activeOpacity={0.8}
                className="flex-row items-center gap-1.5 bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-800 px-3 py-1.5 rounded-xl"
              >
                <Ionicons name="refresh-outline" size={14} color="#0D9488" />
                <Text className="text-xs font-bold text-primary-700 dark:text-primary-300">
                  Reset to Current Month
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          filteredRecords.map((item, idx) => {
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
                <View className="flex-[1.2] pr-1.5">
                  <View className="flex-row items-center gap-1">
                    {isSelected && (
                      <View className="w-1.5 h-4 rounded-full bg-primary" />
                    )}
                    <Text
                      numberOfLines={1}
                      className="text-xs font-bold text-slate-800 dark:text-slate-100"
                    >
                      {item.formatted?.date ||
                        item.inputValues?.date ||
                        item.readingDate}
                    </Text>
                  </View>
                  <Text
                    numberOfLines={1}
                    className="text-[11px] text-slate-500 dark:text-slate-400"
                  >
                    {item.formatted?.time ||
                      item.inputValues?.time ||
                      item.readingTime}
                  </Text>
                </View>

                {/* Col 2: Period Badge */}
                <View className="flex-1 pr-1.5">
                  <View className="self-start max-w-full px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
                    <Text
                      numberOfLines={1}
                      className="text-[11px] font-semibold capitalize text-slate-700 dark:text-slate-300"
                    >
                      {item.period}
                    </Text>
                  </View>
                </View>

                {/* Col 3: Glucose Value + Status */}
                <View className="flex-[1.1] pr-1.5">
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
                    <Text
                      numberOfLines={1}
                      className={`text-[10px] font-medium ${status.textCol}`}
                    >
                      {status.label}
                    </Text>
                  </View>
                </View>

                {/* Col 4: Edit & Delete Buttons */}
                <View className="w-[72px] flex-row justify-end items-center gap-1.5">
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
    </View>
  );
};