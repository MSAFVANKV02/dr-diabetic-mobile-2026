// components/tabs/gluco-meter-page/create/GlucoEntryModalForm.tsx

import CommonForm from "@/components/global/forms/CommonForm";
import {
  glucoFormSchema,
  GlucoFormValuesType,
  GlucoRecord,
} from "@/schema/glucometer-schema";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, subDays } from "date-fns";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { glucoReadingFormFields } from "./render-gluco-inputs";

interface GlucoEntryModalFormProps {
  visible: boolean;
  isEdit: boolean;
  initialData: GlucoRecord | null;
  onClose: () => void;
  onSubmitForm: (data: GlucoFormValuesType) => void;
}

export const GlucoEntryModalForm: React.FC<GlucoEntryModalFormProps> = ({
  visible,
  isEdit,
  initialData,
  onClose,
  onSubmitForm,
}) => {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();

  const snapPoints = useMemo(() => ["76%", "92%"], []);
  const bottomSheetRef = useRef<BottomSheet>(null);

  const form = useForm<GlucoFormValuesType>({
    resolver: zodResolver(glucoFormSchema) as any,
    defaultValues: {
      glucoseValue: "",
      date: format(new Date(), "yyyy-MM-dd"),
      time: format(new Date(), "hh:mm a"),
      period: "fasting",
      notes: "",
    },
  });

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.45}
        pressBehavior="close"
      />
    ),
    [],
  );

  // Reset form when opening
  useEffect(() => {
    if (!visible) return;

    if (isEdit && initialData) {
      form.reset({
        glucoseValue:
          initialData.glucoseValue !== undefined
            ? String(initialData.glucoseValue)
            : "",
        date: initialData.date || format(new Date(), "yyyy-MM-dd"),
        time: initialData.time || format(new Date(), "hh:mm a"),
        period: initialData.period || "fasting",
        notes: initialData.notes || "",
      });
    } else {
      form.reset({
        glucoseValue: "",
        date: format(new Date(), "yyyy-MM-dd"),
        time: format(new Date(), "hh:mm a"),
        period: "fasting",
        notes: "",
      });
    }
  }, [visible, isEdit, initialData, form]);

  // Open / close drawer
  useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.snapToIndex(0);
    } else {
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  const handleFormSubmit = form.handleSubmit((values) => {
    onSubmitForm(values);
  });

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={onClose}
      backdropComponent={renderBackdrop}
      animationConfigs={{
        damping: 30,
        stiffness: 220,
        mass: 0.8,
      }}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={{
        backgroundColor: colorScheme === "dark" ? "#0F172A" : "#FFFFFF",
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
      }}
      handleIndicatorStyle={{
        backgroundColor: colorScheme === "dark" ? "#475569" : "#CBD5E1",
        width: 48,
      }}
    >
      <View className="flex-1">
        {/* Header */}
        <View className="pt-3 pb-3.5 px-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2.5">
              <View className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-950 items-center justify-center">
                <MaterialCommunityIcons
                  name="water-check"
                  size={18}
                  color="#0D9488"
                />
              </View>

              <Text className="text-base font-bold text-slate-900 dark:text-white">
                {isEdit
                  ? "Edit Glucometer Result"
                  : "Log New Glucometer Result"}
              </Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center"
            >
              <Ionicons name="close" size={18} color="#64748B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form */}
        <BottomSheetScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: 32 + insets.bottom,
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="gap-4">
            <CommonForm
              form={form}
              formFields={glucoReadingFormFields(form)}
              handleSubmit={onSubmitForm}
              className="gap-4 p-0 border-none rounded-none"
              childrenClassName="border-none "
              containerClassName=" border-none"
            />
            {/* 1. Glucose Level */}
            {/* <Controller
              control={form.control}
              name="glucoseValue"
              render={({ field, fieldState }) => (
                <View className="gap-1.5">
                  <Text className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Glucose Level (mg/dL)
                  </Text>

                  <View className="relative justify-center">
                    <TextInput
                      value={field.value?.toString() ?? ""}
                      onChangeText={field.onChange}
                      placeholder="e.g. 118"
                      placeholderTextColor="#94A3B8"
                      keyboardType="numeric"
                      className="h-12 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 px-4 pr-16 text-base font-bold text-slate-900 dark:text-white"
                    />

                    <View className="absolute right-4 flex-row items-center">
                      <Text className="text-xs font-bold text-primary-600 dark:text-primary-400">
                        mg/dL
                      </Text>
                    </View>
                  </View>

                  {fieldState.error?.message && (
                    <Text className="text-xs text-red-500">
                      {fieldState.error.message}
                    </Text>
                  )}
                </View>
              )}
            /> */}

            {/* 2. Testing Slot / Period */}
            {/* <Controller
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
            /> */}

            {/* 3. Test Date */}
            <Controller
              control={form.control}
              name="date"
              render={({ field }) => {
                const dateStr =
                  field.value instanceof Date
                    ? format(field.value, "yyyy-MM-dd")
                    : String(field.value || "");

                return (
                  <View className="gap-1.5">
                    <View className="flex-row justify-between items-center">
                      <Text className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Test Date (YYYY-MM-DD)
                      </Text>

                      <View className="flex-row gap-1.5">
                        <TouchableOpacity
                          onPress={() =>
                            field.onChange(format(new Date(), "yyyy-MM-dd"))
                          }
                          className="bg-primary-50 dark:bg-primary-950 px-2.5 py-1 rounded-lg border border-primary-200 dark:border-primary-800"
                        >
                          <Text className="text-[11px] font-semibold text-primary">
                            Today
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() =>
                            field.onChange(
                              format(subDays(new Date(), 1), "yyyy-MM-dd"),
                            )
                          }
                          className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700"
                        >
                          <Text className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                            Yesterday
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View className="relative justify-center">
                      <TextInput
                        value={dateStr}
                        onChangeText={field.onChange}
                        placeholder="YYYY-MM-DD (e.g. 2026-11-14)"
                        placeholderTextColor="#94A3B8"
                        className="h-12 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 pl-10 pr-4 text-sm font-medium text-slate-900 dark:text-white"
                      />

                      <View className="absolute left-3">
                        <Ionicons
                          name="calendar-outline"
                          size={18}
                          color="#0D9488"
                        />
                      </View>
                    </View>
                  </View>
                );
              }}
            />

            {/* 4. Test Time */}
            <Controller
              control={form.control}
              name="time"
              render={({ field }) => {
                const timeValue = String(field.value || "");
                const isPM = /pm/i.test(timeValue);
                const isAM =
                  /am/i.test(timeValue) || (!isPM && Boolean(timeValue));

                const toggleMeridiem = (target: "AM" | "PM") => {
                  Haptics.selectionAsync();

                  const raw = timeValue.trim();

                  if (!raw) {
                    field.onChange(`${format(new Date(), "hh:mm")} ${target}`);
                    return;
                  }

                  const cleaned = raw.replace(/\s*(am|pm)/i, "").trim();

                  field.onChange(
                    `${cleaned || format(new Date(), "hh:mm")} ${target}`,
                  );
                };

                return (
                  <View className="gap-1.5">
                    <View className="flex-row justify-between items-center">
                      <Text className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Test Time
                      </Text>

                      <TouchableOpacity
                        onPress={() =>
                          field.onChange(format(new Date(), "hh:mm a"))
                        }
                        className="bg-primary-50 dark:bg-primary-950 px-2.5 py-1 rounded-lg border border-primary-200 dark:border-primary-800"
                      >
                        <Text className="text-[11px] font-semibold text-primary">
                          Set Current Time
                        </Text>
                      </TouchableOpacity>
                    </View>

                    <View className="flex-row items-center gap-2">
                      <View className="flex-1 relative justify-center">
                        <TextInput
                          value={timeValue}
                          onChangeText={field.onChange}
                          placeholder="hh:mm a (e.g. 07:30 AM)"
                          placeholderTextColor="#94A3B8"
                          className="h-12 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 pl-10 pr-3 text-sm font-semibold text-slate-900 dark:text-white"
                        />

                        <View className="absolute left-3">
                          <Ionicons
                            name="time-outline"
                            size={18}
                            color="#0D9488"
                          />
                        </View>
                      </View>

                      <View className="flex-row rounded-xl border border-slate-300 dark:border-slate-700 overflow-hidden bg-slate-100 dark:bg-slate-800 h-12 items-center p-1 gap-1">
                        <TouchableOpacity
                          onPress={() => toggleMeridiem("AM")}
                          className={`px-3.5 h-10 rounded-lg justify-center items-center ${
                            isAM ? "bg-primary" : "bg-transparent"
                          }`}
                        >
                          <Text
                            className={`text-xs font-bold ${
                              isAM
                                ? "text-white"
                                : "text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            AM
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => toggleMeridiem("PM")}
                          className={`px-3.5 h-10 rounded-lg justify-center items-center ${
                            isPM ? "bg-primary" : "bg-transparent"
                          }`}
                        >
                          <Text
                            className={`text-xs font-bold ${
                              isPM
                                ? "text-white"
                                : "text-slate-500 dark:text-slate-400"
                            }`}
                          >
                            PM
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                );
              }}
            />

            {/* 5. Clinical / Meal Notes */}
            <Controller
              control={form.control}
              name="notes"
              render={({ field }) => (
                <View className="gap-1.5">
                  <Text className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Clinical / Meal Notes (Optional)
                  </Text>

                  <TextInput
                    value={field.value ?? ""}
                    onChangeText={field.onChange}
                    placeholder="e.g. Tested 2 hours after breakfast"
                    placeholderTextColor="#94A3B8"
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                    className="min-h-[84px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 p-3.5 text-sm text-slate-900 dark:text-white"
                  />
                </View>
              )}
            />

            {/* Action Buttons */}
            <View className="flex-row justify-end items-center gap-3 mt-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <TouchableOpacity
                onPress={onClose}
                className="h-12 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5"
              >
                <Text className="font-semibold text-slate-700 dark:text-slate-300 text-sm">
                  Close
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  form.reset();
                }}
                className="h-12 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-5"
              >
                <Text className="font-semibold text-slate-700 dark:text-slate-300 text-sm">
                  Reset
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleFormSubmit()}
                className="h-12 flex-1 items-center justify-center rounded-xl bg-primary px-6 shadow-sm"
              >
                <Text className="font-bold text-white text-sm">
                  {isEdit ? "Update Result" : "Save Reading"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </BottomSheetScrollView>
      </View>
    </BottomSheet>
  );
};
