// components/tabs/gluco-meter-page/create/GlucoEntryModalForm.tsx

import CommonForm from "@/components/global/forms/CommonForm";
import {
  glucoFormSchema,
  GlucoFormValuesType,
} from "@/schema/glucometer-schema";
import { IGlucometerRecord } from "@/types/glucometer/glucometer-records-types";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useForm } from "react-hook-form";
import { Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { glucoReadingFormFields } from "./render-gluco-inputs";

interface GlucoEntryModalFormProps {
  visible: boolean;
  isEdit: boolean;
  initialData: IGlucometerRecord | null;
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
      glucoseValue: 200,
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
            ? Number(initialData.glucoseValue)
            : 200,
        date:
          initialData.inputValues?.date ||
          initialData.formatted?.date ||
          format(new Date(), "yyyy-MM-dd"),
        time:
          initialData.inputValues?.time ||
          initialData.formatted?.time ||
          format(new Date(), "hh:mm a"),
        period: initialData.period || "fasting",
        notes: initialData.notes || "",
      });
    } else {
      form.reset({
        glucoseValue: 0,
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
              className="gap-4 p-0 rounded-none"
              childrenClassName="border-none "
              containerClassName=" border-none"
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
