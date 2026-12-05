import { cn } from "@/lib/utils";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isValid,
  parse,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from "date-fns";
import * as Haptics from "expo-haptics";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react-native";
import React, { useMemo, useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { Modal, Pressable, Text, TouchableOpacity, View } from "react-native";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function parseDateValue(value: unknown): Date | null {
  if (value instanceof Date) {
    return isValid(value) ? value : null;
  }

  if (typeof value === "string" && value.trim()) {
    const raw = value.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      const parsed = parse(raw, "yyyy-MM-dd", new Date());
      return isValid(parsed) ? parsed : null;
    }

    const fallback = new Date(raw);
    return isValid(fallback) ? fallback : null;
  }

  return null;
}

function CalendarModal({
  visible,
  selectedDate,
  viewMonth,
  onChangeViewMonth,
  title = "Select Date",
  onSelect,
  onClose,
}: {
  visible: boolean;
  selectedDate: Date | null;
  viewMonth: Date;
  onChangeViewMonth: (month: Date) => void;
  title?: string;
  onSelect: (date: Date) => void;
  onClose: () => void;
}) {
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(viewMonth);
    const monthEnd = endOfMonth(viewMonth);
    return eachDayOfInterval({
      start: startOfWeek(monthStart, { weekStartsOn: 0 }),
      end: endOfWeek(monthEnd, { weekStartsOn: 0 }),
    });
  }, [viewMonth]);

  const today = new Date();
  const yesterday = subDays(today, 1);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        onPress={onClose}
        className="flex-1 items-center justify-center bg-black/50 px-5"
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="w-full max-w-[360px] rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <View className="mb-3 flex-row items-center justify-between">
            <View>
              <Text className="text-base font-bold text-slate-900 dark:text-white">
                {title}
              </Text>
              <Text className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {selectedDate
                  ? format(selectedDate, "EEE, dd MMM yyyy")
                  : "Pick a date from calendar"}
              </Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              className="h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800"
            >
              <X size={16} color="#64748B" />
            </TouchableOpacity>
          </View>

          {/* Quick Shortcuts */}
          <View className="mb-3 flex-row gap-2">
            <TouchableOpacity
              onPress={() => {
                Haptics.selectionAsync();
                onSelect(today);
              }}
              className="rounded-lg border border-primary-200 bg-primary-50 px-3 py-1.5 dark:border-primary-800 dark:bg-primary-950"
            >
              <Text className="text-xs font-semibold text-primary">Today</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                Haptics.selectionAsync();
                onSelect(yesterday);
              }}
              className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800"
            >
              <Text className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Yesterday
              </Text>
            </TouchableOpacity>
          </View>

          {/* Month Navigation */}
          <View className="mb-2 flex-row items-center justify-between rounded-xl bg-slate-50 px-2 py-1.5 dark:bg-slate-800/70">
            <TouchableOpacity
              onPress={() => {
                Haptics.selectionAsync();
                onChangeViewMonth(subMonths(viewMonth, 1));
              }}
              className="h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-slate-800"
            >
              <ChevronLeft size={18} color="#334155" />
            </TouchableOpacity>

            <Text className="text-sm font-bold text-slate-900 dark:text-white">
              {format(viewMonth, "MMMM yyyy")}
            </Text>

            <TouchableOpacity
              onPress={() => {
                Haptics.selectionAsync();
                onChangeViewMonth(addMonths(viewMonth, 1));
              }}
              className="h-8 w-8 items-center justify-center rounded-lg bg-white dark:bg-slate-800"
            >
              <ChevronRight size={18} color="#334155" />
            </TouchableOpacity>
          </View>

          {/* Weekday Row */}
          <View className="mb-1 flex-row">
            {WEEK_DAYS.map((day) => (
              <View key={day} className="w-[14.28%] items-center py-1">
                <Text className="text-[11px] font-bold text-slate-400 dark:text-slate-500">
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View className="flex-row flex-wrap">
            {calendarDays.map((day) => {
              const inCurrentMonth = isSameMonth(day, viewMonth);
              const isSelected = selectedDate
                ? isSameDay(day, selectedDate)
                : false;
              const isTodayDate = isSameDay(day, today);

              return (
                <TouchableOpacity
                  key={day.toISOString()}
                  onPress={() => {
                    Haptics.selectionAsync();
                    onSelect(day);
                  }}
                  className="w-[14.28%] aspect-square items-center justify-center p-0.5"
                >
                  <View
                    className={`h-9 w-9 items-center justify-center rounded-full ${
                      isSelected
                        ? "bg-primary"
                        : isTodayDate
                          ? "border border-primary bg-primary-50 dark:bg-primary-950"
                          : "bg-transparent"
                    }`}
                  >
                    <Text
                      className={`text-xs ${
                        isSelected
                          ? "font-bold text-white"
                          : isTodayDate
                            ? "font-bold text-primary"
                            : inCurrentMonth
                              ? "font-semibold text-slate-800 dark:text-slate-200"
                              : "font-normal text-slate-300 dark:text-slate-600"
                      }`}
                    >
                      {format(day, "d")}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function DateField<F extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  required,
  disabled,
  icon,
  formItemClassName,
  fieldLabelClassName,
  inputClassName,
}: {
  control: Control<F>;
  name: Path<F>;
  label: React.ReactNode;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  formItemClassName?: string;
  fieldLabelClassName?: string;
  inputClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<Date>(() =>
    startOfMonth(new Date()),
  );

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const parsedDate = parseDateValue(field.value);

        return (
          <View className={cn("gap-1.5", formItemClassName)}>
            <Text
              className={cn(
                "text-xs font-medium text-slate-600 dark:text-slate-300",
                fieldLabelClassName,
              )}
            >
              {label}
              {required && <Text className="text-red-500"> *</Text>}
            </Text>

            <TouchableOpacity
              disabled={disabled}
              activeOpacity={0.75}
              onPress={() => {
                Haptics.selectionAsync();
                setViewMonth(startOfMonth(parsedDate ?? new Date()));
                setOpen(true);
              }}
              className={cn(
                "h-12 flex-row items-center justify-between rounded-xl border bg-white px-3 dark:bg-slate-800",
                fieldState.error
                  ? "border-red-500"
                  : "border-slate-300 dark:border-slate-700",
                inputClassName,
              )}
            >
              <View className="flex-row items-center gap-2.5">
                {icon ?? <CalendarDays size={16} color="#0D9488" />}

                <Text
                  className={cn(
                    "text-sm font-medium",
                    parsedDate
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-400",
                  )}
                >
                  {parsedDate
                    ? format(parsedDate, "dd MMM yyyy (yyyy-MM-dd)")
                    : placeholder || "Select Date"}
                </Text>
              </View>

              <ChevronDown size={16} color="#64748B" />
            </TouchableOpacity>

            <CalendarModal
              visible={open}
              selectedDate={parsedDate}
              viewMonth={viewMonth}
              onChangeViewMonth={setViewMonth}
              onClose={() => setOpen(false)}
              onSelect={(selectedDate) => {
                field.onChange(format(selectedDate, "yyyy-MM-dd"));
                setOpen(false);
              }}
            />

            {fieldState.error?.message && (
              <Text className="text-xs text-red-500">
                {fieldState.error.message}
              </Text>
            )}
          </View>
        );
      }}
    />
  );
}
// ========================

type DateRangeValue = {
  from?: Date | string;
  to?: Date | string;
};

export function DateRangeField<F extends FieldValues>({
  control,
  name,
  label,
  required,
  disabled,
  labelClassName,
}: {
  control: Control<F>;
  name: Path<F>;
  label: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  labelClassName?: string;
}) {
  const [pickerType, setPickerType] = useState<"from" | "to" | null>(null);
  const [viewMonth, setViewMonth] = useState<Date>(() =>
    startOfMonth(new Date()),
  );

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const value = (field.value as DateRangeValue) || {};
        const fromDate = parseDateValue(value.from);
        const toDate = parseDateValue(value.to);

        return (
          <View className="gap-2">
            <Text className={cn("text-xs font-medium", labelClassName)}>
              {label}
              {required && <Text className="text-red-500"> *</Text>}
            </Text>

            <TouchableOpacity
              disabled={disabled}
              onPress={() => {
                setViewMonth(startOfMonth(fromDate ?? new Date()));
                setPickerType("from");
              }}
              className="h-12 flex-row items-center justify-between rounded-xl border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-slate-800"
            >
              <Text className="text-sm text-slate-800 dark:text-slate-100">
                {fromDate ? format(fromDate, "dd MMM yyyy") : "Start Date"}
              </Text>
              <CalendarDays size={16} color="#0D9488" />
            </TouchableOpacity>

            <TouchableOpacity
              disabled={disabled}
              onPress={() => {
                setViewMonth(startOfMonth(toDate ?? new Date()));
                setPickerType("to");
              }}
              className="h-12 flex-row items-center justify-between rounded-xl border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-slate-800"
            >
              <Text className="text-sm text-slate-800 dark:text-slate-100">
                {toDate ? format(toDate, "dd MMM yyyy") : "End Date"}
              </Text>
              <CalendarDays size={16} color="#0D9488" />
            </TouchableOpacity>

            <CalendarModal
              visible={pickerType !== null}
              title={
                pickerType === "from" ? "Select Start Date" : "Select End Date"
              }
              selectedDate={pickerType === "from" ? fromDate : toDate}
              viewMonth={viewMonth}
              onChangeViewMonth={setViewMonth}
              onClose={() => setPickerType(null)}
              onSelect={(selectedDate) => {
                if (!pickerType) return;
                field.onChange({
                  ...value,
                  [pickerType]: selectedDate,
                });
                setPickerType(null);
              }}
            />

            {fieldState.error?.message && (
              <Text className="text-xs text-red-500">
                {fieldState.error.message}
              </Text>
            )}
          </View>
        );
      }}
    />
  );
}
