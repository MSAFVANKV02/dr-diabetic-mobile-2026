import { Eye, EyeOff } from "lucide-react-native";
import React, { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import {
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

export function InputField<F extends FieldValues>(props: {
  control: Control<F>;
  defaultValue?: string | number;
  name: Path<F>;
  label?: React.ReactNode;
  placeholder?: string;
  required?: boolean;
  type?: string;
  disabled?: boolean;
  className?: string;
  formItemClassName?: string;
  min?: string | number;
  max?: string | number;
  value?: any;
  id?: string;
  labelClassName?: string;
  autoFocus?: boolean;
  icon?: React.ReactNode;
  readonly?: boolean;
  floatingLabel?: string;
  inputProps?: TextInputProps;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Controller
      control={props.control}
      name={props.name}
      defaultValue={props.defaultValue as any}
      render={({ field, fieldState }) => {
        const showFloatingLabel =
          isFocused || (field.value && String(field.value).length > 0);

        return (
          <View className={props.formItemClassName}>
            {props.label && (
              <Text
                className={`mb-2 text-xs text-slate-600 ${props.labelClassName ?? ""}`}
              >
                {props.label}
                {props.required && <Text className="text-red-500"> *</Text>}
              </Text>
            )}

            <View className="relative">
              {props.icon && (
                <View className="absolute left-3 top-4 z-20">{props.icon}</View>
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
                  {props.floatingLabel.length > 13
                    ? `${props.floatingLabel.slice(0, 13)}..`
                    : props.floatingLabel}
                </Text>
              )}

              <TextInput
                {...props.inputProps}
                autoFocus={props.autoFocus}
                editable={!props.disabled && !props.readonly}
                value={field.value?.toString() ?? ""}
                placeholder={props.placeholder}
                placeholderTextColor="#94A3B8"

                secureTextEntry={props.type === "password" && !showPassword}

                keyboardType={
                  props.type === "email"
                    ? "email-address"
                    : props.type === "phone"
                      ? "phone-pad"
                      : props.type === "number"
                        ? "numeric"
                        : "default"
                }

                autoCapitalize={
                  props.type === "email" ||
                  props.type === "password" ||
                  props.type === "phone"
                    ? "none"
                    : "sentences"
                }

                autoCorrect={props.type !== "email"}

                autoComplete={
                  props.type === "email"
                    ? "email"
                    : props.type === "password"
                      ? "password"
                      : props.type === "phone"
                        ? "tel"
                        : "off"
                }

                textContentType={
                  props.type === "email"
                    ? "emailAddress"
                    : props.type === "password"
                      ? "password"
                      : props.type === "phone"
                        ? "telephoneNumber"
                        : "none"
                }

                importantForAutofill="yes"

                returnKeyType={
                  props.type === "email"
                    ? "next"
                    : props.type === "password"
                      ? "done"
                      : "next"
                }

                maxLength={
                  props.type === "phone" ? 10 : props.inputProps?.maxLength
                }

                onChangeText={(text) => {
                  let value = text;

                  switch (props.type) {
                    case "phone":
                      value = text.replace(/[^0-9]/g, "");
                      field.onChange(value);
                      break;

                    case "number":
                      value = text.replace(/[^0-9.]/g, "");

                      field.onChange(value === "" ? "" : Number(value));
                      break;

                    case "email":
                      field.onChange(text.trim().toLowerCase());
                      break;

                    default:
                      field.onChange(text);
                  }
                }}

                onFocus={() => setIsFocused(true)}

                onBlur={() => {
                  setIsFocused(false);
                  field.onBlur();
                }}

                className={`
      h-12 rounded-xl border bg-white px-3 text-base text-slate-900
      ${props.icon ? "pl-10" : ""}
      ${props.type === "password" ? "pr-12" : ""}
      ${fieldState.error ? "border-red-500" : "border-slate-300"}
      ${props.className ?? ""}
  `}
              />

              {props.type === "password" && (
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3"
                >
                  {showPassword ? (
                    <Eye size={20} color="#64748B" />
                  ) : (
                    <EyeOff size={20} color="#64748B" />
                  )}
                </TouchableOpacity>
              )}
            </View>

            {fieldState.error?.message && (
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
