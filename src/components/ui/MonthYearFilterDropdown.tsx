// components/ui/MonthYearFilterDropdown.tsx
import { Ionicons } from "@expo/vector-icons";
import { endOfMonth, endOfYear, isValid, parseISO, startOfMonth, startOfYear } from "date-fns";
import React, { useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export interface MonthYearFilterValue {
  /** Month index 0–11, or "ALL" for every month in the selected year */
  month: number | "ALL";
  /** 4-digit year (e.g., 2026), or "ALL" for all years */
  year: number | "ALL";
}

export interface DateRangeSelection {
  startDate: Date | null;
  endDate: Date | null;
}

interface MonthYearFilterDropdownProps {
  value: MonthYearFilterValue;
  /** Raw ISO dates from records so available years populate automatically */
  availableDates?: (string | Date | undefined)[];
  /** Fired whenever month, year, or "All Data" changes */
  onChange: (value: MonthYearFilterValue, range: DateRangeSelection) => void;
}

const MONTHS = [
  { index: 0, short: "Jan" },
  { index: 1, short: "Feb" },
  { index: 2, short: "Mar" },
  { index: 3, short: "Apr" },
  { index: 4, short: "May" },
  { index: 5, short: "Jun" },
  { index: 6, short: "Jul" },
  { index: 7, short: "Aug" },
  { index: 8, short: "Sep" },
  { index: 9, short: "Oct" },
  { index: 10, short: "Nov" },
  { index: 11, short: "Dec" },
];

/**
 * Converts a { month, year } filter state into startDate & endDate for useSearchStore.setDate().
 */
export const computeDateRangeFromFilter = (
  filter: MonthYearFilterValue,
): DateRangeSelection => {
  // 1. All Data (no date filter)
  if (filter.year === "ALL" && filter.month === "ALL") {
    return { startDate: null, endDate: null };
  }

  // 2. Specific Year + All Months -> Jan 1 to Dec 31 of that year
  if (filter.year !== "ALL" && filter.month === "ALL") {
    const anchor = new Date(filter.year, 0, 1);
    return {
      startDate: startOfYear(anchor),
      endDate: endOfYear(anchor),
    };
  }

  // 3. Specific Month + Specific Year (or fallback to current year if year === "ALL")
  const targetYear =
    filter.year === "ALL" ? new Date().getFullYear() : filter.year;
  const targetMonth = filter.month === "ALL" ? 0 : filter.month;
  const anchor = new Date(targetYear, targetMonth, 1);

  return {
    startDate: startOfMonth(anchor),
    endDate: endOfMonth(anchor),
  };
};

export const MonthYearFilterDropdown: React.FC<MonthYearFilterDropdownProps> = ({
  value,
  availableDates = [],
  onChange,
}) => {
  const [openPicker, setOpenPicker] = useState<"month" | "year" | null>(null);

  // Build unique descending list of years (always includes current year)
  const years = useMemo<number[]>(() => {
    const yearSet = new Set<number>([new Date().getFullYear()]);

    availableDates.forEach((raw) => {
      if (!raw) return;
      const parsed = typeof raw === "string" ? parseISO(raw) : new Date(raw);
      if (isValid(parsed)) {
        yearSet.add(parsed.getFullYear());
      }
    });

    return Array.from(yearSet).sort((a, b) => b - a);
  }, [availableDates]);

  const isAllData = value.month === "ALL" && value.year === "ALL";

  const monthLabel =
    value.month === "ALL"
      ? "All Months"
      : MONTHS.find((m) => m.index === value.month)?.short ?? "Month";

  const yearLabel = value.year === "ALL" ? "All Years" : String(value.year);

  const handleSelectMonth = (month: number | "ALL") => {
    // If user picks a specific month while year is "ALL", snap year to current year
    const nextYear =
      month !== "ALL" && value.year === "ALL"
        ? new Date().getFullYear()
        : value.year;

    const next: MonthYearFilterValue = { month, year: nextYear };
    setOpenPicker(null);
    onChange(next, computeDateRangeFromFilter(next));
  };

  const handleSelectYear = (year: number | "ALL") => {
    // Selecting "All Years" switches to full "All Data"
    const next: MonthYearFilterValue =
      year === "ALL" ? { month: "ALL", year: "ALL" } : { ...value, year };

    setOpenPicker(null);
    onChange(next, computeDateRangeFromFilter(next));
  };

  const handleResetAllData = () => {
    const next: MonthYearFilterValue = { month: "ALL", year: "ALL" };
    onChange(next, { startDate: null, endDate: null });
  };

  return (
    <>
      {/* Compact Row of Separate Month, Year & All Data Controls */}
      <View className="flex-row items-center gap-1.5 flex-wrap">
        {/* Month Dropdown Trigger */}
        <TouchableOpacity
          onPress={() => setOpenPicker("month")}
          activeOpacity={0.8}
          className="flex-row items-center gap-1 bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-800 px-2.5 py-1.5 rounded-xl"
        >
          <Ionicons name="calendar-outline" size={13} color="#0D9488" />
          <Text className="text-xs font-bold text-primary-700 dark:text-primary-300">
            {monthLabel}
          </Text>
          <Ionicons name="chevron-down" size={12} color="#0D9488" />
        </TouchableOpacity>

        {/* Year Dropdown Trigger */}
        <TouchableOpacity
          onPress={() => setOpenPicker("year")}
          activeOpacity={0.8}
          className="flex-row items-center gap-1 bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-800 px-2.5 py-1.5 rounded-xl"
        >
          <Text className="text-xs font-bold text-primary-700 dark:text-primary-300">
            {yearLabel}
          </Text>
          <Ionicons name="chevron-down" size={12} color="#0D9488" />
        </TouchableOpacity>

        {/* Quick "All Data" Toggle Pill */}
        {!isAllData && (
          <TouchableOpacity
            onPress={handleResetAllData}
            activeOpacity={0.8}
            className="flex-row items-center gap-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 rounded-xl"
          >
            <Text className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              All Data
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Month Picker Modal (3x4 Compact Grid — Zero Overflow) */}
      <Modal
        visible={openPicker === "month"}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpenPicker(null)}
      >
        <Pressable
          onPress={() => setOpenPicker(null)}
          className="flex-1 bg-black/50 items-center justify-center px-5"
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            className="w-full max-w-[330px] bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 shadow-xl"
          >
            <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
              <Text className="text-base font-extrabold text-slate-900 dark:text-white">
                Select Month
              </Text>
              <TouchableOpacity
                onPress={() => setOpenPicker(null)}
                className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center"
              >
                <Ionicons name="close" size={15} color="#64748B" />
              </TouchableOpacity>
            </View>

            {/* "All Months" Option */}
            <TouchableOpacity
              onPress={() => handleSelectMonth("ALL")}
              className={`w-full py-2.5 px-3 rounded-xl mb-2.5 flex-row items-center justify-between border ${
                value.month === "ALL"
                  ? "bg-primary-50 dark:bg-primary-950 border-primary-400"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700"
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  value.month === "ALL"
                    ? "text-primary-700 dark:text-primary-300"
                    : "text-slate-700 dark:text-slate-200"
                }`}
              >
                All Months (Full Year / All Data)
              </Text>
              {value.month === "ALL" && (
                <Ionicons name="checkmark-circle" size={16} color="#0D9488" />
              )}
            </TouchableOpacity>

            {/* 12 Months in a Clean 3-Column Grid */}
            <View className="flex-row flex-wrap justify-between gap-y-2">
              {MONTHS.map((m) => {
                const isSelected = value.month === m.index;
                return (
                  <TouchableOpacity
                    key={m.index}
                    onPress={() => handleSelectMonth(m.index)}
                    className={`w-[31%] py-2.5 rounded-xl items-center border ${
                      isSelected
                        ? "bg-primary border-primary"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        isSelected
                          ? "text-white"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {m.short}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Year Picker Modal */}
      <Modal
        visible={openPicker === "year"}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpenPicker(null)}
      >
        <Pressable
          onPress={() => setOpenPicker(null)}
          className="flex-1 bg-black/50 items-center justify-center px-5"
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            className="w-full max-w-[300px] max-h-[60%] bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 shadow-xl"
          >
            <View className="flex-row items-center justify-between pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
              <Text className="text-base font-extrabold text-slate-900 dark:text-white">
                Select Year
              </Text>
              <TouchableOpacity
                onPress={() => setOpenPicker(null)}
                className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center"
              >
                <Ionicons name="close" size={15} color="#64748B" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* All Years Option */}
              <TouchableOpacity
                onPress={() => handleSelectYear("ALL")}
                className={`flex-row items-center justify-between px-3.5 py-3 rounded-xl mb-1.5 ${
                  value.year === "ALL"
                    ? "bg-primary-50 dark:bg-primary-950 border border-primary-300"
                    : "bg-slate-50 dark:bg-slate-800/60"
                }`}
              >
                <Text
                  className={`text-sm font-bold ${
                    value.year === "ALL"
                      ? "text-primary-700 dark:text-primary-300"
                      : "text-slate-700 dark:text-slate-200"
                  }`}
                >
                  All Years (All Data)
                </Text>
                {value.year === "ALL" && (
                  <Ionicons name="checkmark-circle" size={18} color="#0D9488" />
                )}
              </TouchableOpacity>

              {/* Distinct Years */}
              {years.map((yr) => {
                const isSelected = value.year === yr;
                return (
                  <TouchableOpacity
                    key={yr}
                    onPress={() => handleSelectYear(yr)}
                    className={`flex-row items-center justify-between px-3.5 py-3 rounded-xl mb-1.5 ${
                      isSelected
                        ? "bg-primary-50 dark:bg-primary-950 border border-primary-300"
                        : "bg-slate-50 dark:bg-slate-800/60"
                    }`}
                  >
                    <Text
                      className={`text-sm font-bold ${
                        isSelected
                          ? "text-primary-700 dark:text-primary-300"
                          : "text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {yr}
                    </Text>
                    {isSelected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color="#0D9488"
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};