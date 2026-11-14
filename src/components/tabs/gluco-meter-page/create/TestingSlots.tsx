import { GlucoFormValuesType } from "@/schema/glucometer-schema";
import * as Haptics from "expo-haptics";
import { Controller, UseFormReturn } from "react-hook-form";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

const EXTENDED_SLOTS = [
  { label: "Fasting", value: "fasting" },
  { label: "Morning", value: "morning" },
  { label: "Noon", value: "noon" },
  { label: "Evening", value: "evening" },
  { label: "Night", value: "night" },
  { label: "Post-Meal", value: "post-meal" },
  { label: "Bedtime", value: "bedtime" },
];

type Props = {
  form: UseFormReturn<GlucoFormValuesType>;
};

const TestingSlots = ({ form }: Props) => {
  return (
    <Controller
      control={form.control}
      name="period"
      render={({ field }) => {
        const currentValue = String(field.value || "");

        return (
          <View className="gap-2">
            <View className="flex-row justify-between items-center">
              <Text className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Testing Slot / Period
              </Text>

              {Boolean(currentValue) && (
                <TouchableOpacity
                  onPress={() => field.onChange("")}
                  hitSlop={{
                    top: 8,
                    bottom: 8,
                    left: 8,
                    right: 8,
                  }}
                >
                  <Text className="text-[11px] font-semibold text-primary">
                    Clear
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <View className="flex-row flex-wrap gap-2">
              {EXTENDED_SLOTS.map((slot) => {
                const isSelected =
                  currentValue.trim().toLowerCase() ===
                    slot.value.toLowerCase() ||
                  currentValue.trim().toLowerCase() ===
                    slot.label.toLowerCase();

                return (
                  <TouchableOpacity
                    key={slot.value}
                    onPress={() => {
                      Haptics.selectionAsync();
                      field.onChange(isSelected ? "" : slot.value);
                    }}
                    activeOpacity={0.75}
                    className={`px-3.5 py-2 rounded-xl border ${
                      isSelected
                        ? "bg-primary border-primary"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Text
                      className={`text-xs ${
                        isSelected
                          ? "font-bold text-white"
                          : "font-medium text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {slot.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TextInput
              value={currentValue}
              onChangeText={field.onChange}
              placeholder="Or type custom period (e.g. Post-Workout)"
              placeholderTextColor="#94A3B8"
              className="h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 px-3.5 text-xs text-slate-900 dark:text-white"
            />
          </View>
        );
      }}
    />
  );
};

export default TestingSlots;
