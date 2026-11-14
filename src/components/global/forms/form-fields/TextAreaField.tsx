import React, { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import {
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

export function TextAreaField<F extends FieldValues>(props: {
  control: Control<F>;
  name: Path<F>;
  defaultValue?: string;
  label?: React.ReactNode;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  icon?: React.ReactNode;
  className?: string;
  formItemClassName?: string;
  labelClassName?: string;
  floatingLabel?: string;
  numberOfLines?: number;
  inputProps?: TextInputProps;
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Controller
      control={props.control}
      name={props.name}
      defaultValue={props.defaultValue as any}
      render={({ field, fieldState }) => {
        const showFloatingLabel =
          isFocused || !!field.value?.toString();

        return (
          <View className={props.formItemClassName}>
            {props.label && (
              <Text
                className={`mb-2 text-xs text-slate-600 ${props.labelClassName ?? ""}`}
              >
                {props.label}
                {props.required && (
                  <Text className="text-red-500"> *</Text>
                )}
              </Text>
            )}

            <View className="relative">
              {props.icon && (
                <View className="absolute left-3 top-4 z-20">
                  {props.icon}
                </View>
              )}

              {props.floatingLabel && (
                <Text
                  className={`
                    absolute z-10 bg-white px-1 text-slate-500
                    ${props.icon ? "left-10" : "left-3"}
                    ${
                      showFloatingLabel
                        ? "-top-2 text-[11px]"
                        : "top-4 opacity-0"
                    }
                  `}
                >
                  {props.floatingLabel}
                </Text>
              )}

              <TextInput
                {...props.inputProps}
                multiline
                numberOfLines={props.numberOfLines ?? 5}
                textAlignVertical="top"
                editable={!props.disabled && !props.readonly}
                value={field.value?.toString() ?? ""}
                placeholder={props.placeholder}
                placeholderTextColor="#94A3B8"
                onChangeText={field.onChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => {
                  setIsFocused(false);
                  field.onBlur();
                }}
                className={`
                  min-h-32 rounded-xl border bg-white p-3 text-base text-slate-900
                  ${props.icon ? "pl-10" : ""}
                  ${
                    fieldState.error
                      ? "border-red-500"
                      : "border-slate-300"
                  }
                  ${props.className ?? ""}
                `}
              />
            </View>

            {fieldState.error && (
              <Text className="mt-1 text-xs text-red-500">
                {fieldState.error.message}
              </Text>
            )}
          </View>
        );
      }}
    />
  );
}