import React from "react";
import { View, Text, Switch } from "react-native";
import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";
import { cn } from "@/lib/utils";

export function SwitchField<F extends FieldValues>(props: {
  control: Control<F>;
  name: Path<F>;
  label: React.ReactNode;
  required?: boolean;
  border?: boolean;
  disabled?: boolean;
  formItemClassName?: string;
  formLabelClassName?: string;
  readonly?: boolean;
}) {
  return (
    <Controller
      control={props.control}
      name={props.name}
      render={({ field, fieldState }) => (
        <View className={cn("gap-1", props.formItemClassName)}>
          <View
            className={cn(
              "flex-row items-center justify-between",
              props.border &&
                "rounded-xl border border-slate-200 bg-white p-4"
            )}
          >
            <Text
              className={cn(
                "text-sm font-medium text-slate-800",
                props.formLabelClassName
              )}
            >
              {props.label}
              {props.required && (
                <Text className="text-red-500"> *</Text>
              )}
            </Text>

            <Switch
              value={!!field.value}
              onValueChange={field.onChange}
              disabled={props.disabled || props.readonly}
            />
          </View>

          {fieldState.error?.message && (
            <Text className="text-xs text-red-500">
              {fieldState.error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}