import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";
import { cn } from "@/lib/utils";

function getDateTimePicker() {
  try {
    const pickerModule = require("@react-native-community/datetimepicker");

    return pickerModule.default ?? pickerModule;
  } catch {
    return null;
  }
}

export function DateField<F extends FieldValues>({
  control,
  name,
  label,
  required,
  disabled,
  formItemClassName,
  fieldLabelClassName,
  inputClassName,
}: {
  control: Control<F>;
  name: Path<F>;
  label: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  formItemClassName?: string;
  fieldLabelClassName?: string;
  inputClassName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const DateTimePicker = open ? getDateTimePicker() : null;

        return (
          <View className={cn("gap-1", formItemClassName)}>
            <Text className={cn("text-xs font-medium", fieldLabelClassName)}>
              {label}
              {required && <Text className="text-red-500"> *</Text>}
            </Text>

            {DateTimePicker ? (
              <>
                <TouchableOpacity
                  disabled={disabled}
                  onPress={() => setOpen(true)}
                  className={cn(
                    "h-12 justify-center rounded-xl border border-slate-300 bg-white px-4",
                    inputClassName,
                  )}
                >
                  <Text className="text-sm text-slate-800">
                    {field.value
                      ? new Date(field.value).toLocaleDateString()
                      : "Select Date"}
                  </Text>
                </TouchableOpacity>

                {open && (
                  <DateTimePicker
                    value={field.value ? new Date(field.value) : new Date()}
                    mode="date"
                    display="default"
                    onChange={(_: unknown, selectedDate?: Date) => {
                      setOpen(false);
                      if (selectedDate) {
                        field.onChange(selectedDate);
                      }
                    }}
                  />
                )}
              </>
            ) : (
              <TextInput
                editable={!disabled}
                value={
                  (field.value as any) instanceof Date
                    ? (field.value as Date).toISOString().split("T")[0]
                    : String(field.value || "")
                }
                onChangeText={field.onChange}
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#94A3B8"
                className={cn(
                  "h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-800",
                  inputClassName,
                )}
              />
            )}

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
  from?: Date;
  to?: Date;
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
  const [pickerType, setPickerType] = useState<
    "from" | "to" | null
  >(null);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const value = (field.value as DateRangeValue) || {};
        const DateTimePicker = pickerType ? getDateTimePicker() : null;

        return (
          <View className="gap-2">
            <Text className={cn("text-xs font-medium", labelClassName)}>
              {label}
              {required && <Text className="text-red-500"> *</Text>}
            </Text>

            <TouchableOpacity
              disabled={disabled}
              onPress={() => setPickerType("from")}
              className="h-12 justify-center rounded-xl border border-slate-300 bg-white px-4"
            >
              <Text>
                {value.from
                  ? new Date(value.from).toLocaleDateString()
                  : "Start Date"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              disabled={disabled}
              onPress={() => setPickerType("to")}
              className="h-12 justify-center rounded-xl border border-slate-300 bg-white px-4"
            >
              <Text>
                {value.to ? new Date(value.to).toLocaleDateString() : "End Date"}
              </Text>
            </TouchableOpacity>

            {pickerType && DateTimePicker && (
              <DateTimePicker
                value={new Date()}
                mode="date"
                onChange={(_: unknown, selectedDate?: Date) => {
                  setPickerType(null);

                  if (!selectedDate) return;

                  field.onChange({
                    ...value,
                    [pickerType]: selectedDate,
                  });
                }}
              />
            )}

            {pickerType && !DateTimePicker && (
              <Text className="text-xs text-red-500">
                Date picker is unavailable in this app build.
              </Text>
            )}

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
