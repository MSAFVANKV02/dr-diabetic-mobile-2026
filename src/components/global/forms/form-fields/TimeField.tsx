import { cn } from "@/lib/utils";
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { ChevronDown, Clock3, X } from "lucide-react-native";
import React, { useMemo, useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Meridiem = "AM" | "PM";

type ParsedTime = {
  hour: number; // 1..12
  minute: number; // 0..59
  period: Meridiem;
};

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = Array.from({ length: 60 }, (_, i) => i);

function parseTimeValue(value: unknown): ParsedTime {
  if (typeof value === "string" && value.trim()) {
    const raw = value.trim();
    // Matches "07:30 AM", "7:30 pm", or "14:30"
    const match = raw.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)?$/i);

    if (match) {
      let parsedHour = Number(match[1]);
      const parsedMinute = Math.min(Math.max(Number(match[2]), 0), 59);
      const rawPeriod = match[3]?.toUpperCase() as Meridiem | undefined;

      if (rawPeriod) {
        const clampedHour = Math.min(Math.max(parsedHour, 1), 12);
        return {
          hour: clampedHour,
          minute: parsedMinute,
          period: rawPeriod,
        };
      }

      // Convert 24-hour input (0..23) to 12-hour format
      const period: Meridiem = parsedHour >= 12 ? "PM" : "AM";
      parsedHour = parsedHour % 12;
      if (parsedHour === 0) parsedHour = 12;

      return {
        hour: parsedHour,
        minute: parsedMinute,
        period,
      };
    }
  }

  const now = new Date();
  const h24 = now.getHours();
  return {
    hour: h24 % 12 || 12,
    minute: now.getMinutes(),
    period: h24 >= 12 ? "PM" : "AM",
  };
}

function formatTimeValue({ hour, minute, period }: ParsedTime): string {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${period}`;
}

export function TimeField<F extends FieldValues>({
  control,
  name,
  label,
  required,
  disabled,
  icon,
  formItemClassName,
  labelClassName,
  className,
}: {
  control: Control<F>;
  name: Path<F>;
  label?: React.ReactNode;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  formItemClassName?: string;
  labelClassName?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ParsedTime>(() => parseTimeValue(""));

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const current = parseTimeValue(field.value);
        const hasValue =
          typeof field.value === "string" && field.value.trim().length > 0;

        const openPicker = () => {
          if (disabled) return;
          Haptics.selectionAsync();
          setDraft(parseTimeValue(field.value));
          setOpen(true);
        };

        const togglePeriod = (nextPeriod: Meridiem) => {
          if (disabled) return;
          Haptics.selectionAsync();
          field.onChange(
            formatTimeValue({
              hour: current.hour,
              minute: current.minute,
              period: nextPeriod,
            }),
          );
        };

        const setNow = () => {
          if (disabled) return;
          Haptics.selectionAsync();
          field.onChange(format(new Date(), "hh:mm a"));
        };

        return (
          <View className={cn("gap-1.5", formItemClassName)}>
            <View className="flex-row items-center justify-between">
              {label ? (
                <Text
                  className={cn(
                    "text-xs font-medium text-slate-600 dark:text-slate-300",
                    labelClassName,
                  )}
                >
                  {label}
                  {required && <Text className="text-red-500"> *</Text>}
                </Text>
              ) : (
                <View />
              )}

              {!disabled && (
                <TouchableOpacity
                  onPress={setNow}
                  className="rounded-lg border border-primary-200 bg-primary-50 px-2 py-0.5 dark:border-primary-800 dark:bg-primary-950"
                >
                  <Text className="text-[11px] font-semibold text-primary">
                    Now
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <View className="flex-row items-center gap-2">
              {/* Hr : Min Picker Trigger */}
              <TouchableOpacity
                disabled={disabled}
                onPress={openPicker}
                activeOpacity={0.75}
                className={cn(
                  "h-12 flex-1 flex-row items-center justify-between rounded-xl border bg-white px-3 dark:bg-slate-800",
                  fieldState.error
                    ? "border-red-500"
                    : "border-slate-300 dark:border-slate-700",
                  className,
                )}
              >
                <View className="flex-row items-center gap-2.5">
                  {icon ?? <Clock3 size={16} color="#0D9488" />}

                  <View className="flex-row items-center gap-1">
                    <View className="rounded-md bg-slate-100 px-2 py-1 dark:bg-slate-700">
                      <Text className="text-sm font-bold text-slate-900 dark:text-white">
                        {hasValue ? String(current.hour).padStart(2, "0") : "--"}
                      </Text>
                    </View>
                    <Text className="text-sm font-bold text-slate-500 dark:text-slate-300">
                      :
                    </Text>
                    <View className="rounded-md bg-slate-100 px-2 py-1 dark:bg-slate-700">
                      <Text className="text-sm font-bold text-slate-900 dark:text-white">
                        {hasValue
                          ? String(current.minute).padStart(2, "0")
                          : "--"}
                      </Text>
                    </View>
                    <Text className="ml-1 text-[11px] text-slate-400">
                      hr / min
                    </Text>
                  </View>
                </View>

                <ChevronDown size={16} color="#64748B" />
              </TouchableOpacity>

              {/* Inline AM / PM Toggle */}
              <View className="h-12 flex-row items-center gap-1 rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
                {(["AM", "PM"] as const).map((periodOption) => {
                  const isActive = current.period === periodOption;
                  return (
                    <TouchableOpacity
                      key={periodOption}
                      disabled={disabled}
                      onPress={() => togglePeriod(periodOption)}
                      className={`h-9 items-center justify-center rounded-lg px-3 ${
                        isActive ? "bg-primary" : "bg-transparent"
                      }`}
                    >
                      <Text
                        className={`text-xs font-bold ${
                          isActive
                            ? "text-white"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {periodOption}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {fieldState.error?.message && (
              <Text className="text-xs text-red-500">
                {fieldState.error.message}
              </Text>
            )}

            {/* Hour / Minute / AM-PM Picker Modal */}
            <TimePickerModal
              visible={open}
              draft={draft}
              onChangeDraft={setDraft}
              onClose={() => setOpen(false)}
              onConfirm={(selected) => {
                field.onChange(formatTimeValue(selected));
                setOpen(false);
              }}
            />
          </View>
        );
      }}
    />
  );
}

function TimePickerModal({
  visible,
  draft,
  onChangeDraft,
  onClose,
  onConfirm,
}: {
  visible: boolean;
  draft: ParsedTime;
  onChangeDraft: (next: ParsedTime) => void;
  onClose: () => void;
  onConfirm: (selected: ParsedTime) => void;
}) {
  const preview = useMemo(() => formatTimeValue(draft), [draft]);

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
          {/* Modal Header */}
          <View className="mb-3 flex-row items-center justify-between">
            <View>
              <Text className="text-base font-bold text-slate-900 dark:text-white">
                Select Time
              </Text>
              <Text className="text-xs font-semibold text-primary">
                {preview}
              </Text>
            </View>

            <View className="flex-row items-center gap-2">
              <TouchableOpacity
                onPress={() => {
                  Haptics.selectionAsync();
                  onChangeDraft(parseTimeValue(format(new Date(), "hh:mm a")));
                }}
                className="rounded-lg border border-primary-200 bg-primary-50 px-2.5 py-1 dark:border-primary-800 dark:bg-primary-950"
              >
                <Text className="text-xs font-semibold text-primary">Now</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={onClose}
                className="h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800"
              >
                <X size={16} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Hour, Minute, AM/PM Columns */}
          <View className="flex-row gap-2.5">
            {/* Hour Column */}
            <View className="flex-1">
              <Text className="mb-1.5 text-center text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                Hr
              </Text>
              <ScrollView
                showsVerticalScrollIndicator={false}
                className="h-48 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/60"
              >
                {HOURS.map((hr) => {
                  const selected = draft.hour === hr;
                  return (
                    <TouchableOpacity
                      key={hr}
                      onPress={() => {
                        Haptics.selectionAsync();
                        onChangeDraft({ ...draft, hour: hr });
                      }}
                      className={`my-0.5 items-center rounded-lg py-2 ${
                        selected ? "bg-primary" : "bg-transparent"
                      }`}
                    >
                      <Text
                        className={`text-sm font-bold ${
                          selected
                            ? "text-white"
                            : "text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        {String(hr).padStart(2, "0")}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Minute Column */}
            <View className="flex-1">
              <Text className="mb-1.5 text-center text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                Min
              </Text>
              <ScrollView
                showsVerticalScrollIndicator={false}
                className="h-48 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/60"
              >
                {MINUTES.map((min) => {
                  const selected = draft.minute === min;
                  return (
                    <TouchableOpacity
                      key={min}
                      onPress={() => {
                        Haptics.selectionAsync();
                        onChangeDraft({ ...draft, minute: min });
                      }}
                      className={`my-0.5 items-center rounded-lg py-2 ${
                        selected ? "bg-primary" : "bg-transparent"
                      }`}
                    >
                      <Text
                        className={`text-sm font-bold ${
                          selected
                            ? "text-white"
                            : "text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        {String(min).padStart(2, "0")}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* AM / PM Column */}
            <View className="w-20">
              <Text className="mb-1.5 text-center text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                AM/PM
              </Text>
              <View className="h-48 justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-800/60">
                {(["AM", "PM"] as const).map((p) => {
                  const selected = draft.period === p;
                  return (
                    <TouchableOpacity
                      key={p}
                      onPress={() => {
                        Haptics.selectionAsync();
                        onChangeDraft({ ...draft, period: p });
                      }}
                      className={`flex-1 items-center justify-center rounded-lg ${
                        selected
                          ? "bg-primary"
                          : "border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
                      }`}
                    >
                      <Text
                        className={`text-sm font-bold ${
                          selected
                            ? "text-white"
                            : "text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        {p}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Footer Buttons */}
          <View className="mt-4 flex-row gap-2.5">
            <TouchableOpacity
              onPress={onClose}
              className="h-11 flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800"
            >
              <Text className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onConfirm(draft)}
              className="h-11 flex-1 items-center justify-center rounded-xl bg-primary"
            >
              <Text className="text-sm font-bold text-white">Done</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
