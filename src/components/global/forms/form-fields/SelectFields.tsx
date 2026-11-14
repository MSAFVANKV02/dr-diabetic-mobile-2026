import { cn } from "@/lib/utils";
import { Check, ChevronDown, Search, X } from "lucide-react-native";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { Text, View } from "react-native";
import MultiSelect from "react-native-sectioned-multi-select";
import { Dropdown } from "react-native-element-dropdown";

function getPicker() {
  try {
    const pickerModule = require("@react-native-picker/picker");

    return pickerModule.Picker;
  } catch {
    return null;
  }
}

export function CustomSelectField<F extends FieldValues>(props: {
  control: Control<F>;
  name: Path<F>;
  label: React.ReactNode;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <Controller
      control={props.control}
      name={props.name}
      render={({ field, fieldState }) => {
        const Picker = getPicker();

        return (
          <View className={cn("gap-1", props.className)}>
            <Text
              className={cn(
                "text-xs font-medium text-slate-700",
                props.labelClassName,
              )}
            >
              {props.label}
              {props.required && <Text className="text-red-500"> *</Text>}
            </Text>

            {Picker ? (
              <View
                className={cn(
                  "overflow-hidden rounded-xl border border-slate-300 bg-white",
                  fieldState.error && "border-red-500",
                )}
              >
                <Picker
                  enabled={!props.disabled}
                  selectedValue={field.value}
                  onValueChange={(value: string) => field.onChange(value)}
                >
                  <Picker.Item label={props.placeholder ?? "Select"} value="" />

                  {props.options.map((option) => (
                    <Picker.Item
                      key={option.value}
                      label={option.label}
                      value={option.value}
                    />
                  ))}
                </Picker>
              </View>
            ) : (
              <Dropdown
                style={{
                  borderWidth: 1,
                  borderColor: fieldState.error ? "#ef4444" : "#cbd5e1",
                  borderRadius: 12,
                  minHeight: 48,
                  paddingHorizontal: 14,
                  backgroundColor: "#ffffff",
                }}
                placeholderStyle={{
                  color: "#94a3b8",
                  fontSize: 14,
                }}
                selectedTextStyle={{
                  color: "#0f172a",
                  fontSize: 14,
                  fontWeight: "500",
                }}
                containerStyle={{
                  borderRadius: 14,
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 5,
                }}
                itemTextStyle={{
                  fontSize: 14,
                  color: "#1e293b",
                }}
                activeColor="#f0fdfa"
                data={props.options}
                labelField="label"
                valueField="value"
                placeholder={props.placeholder ?? "Select"}
                value={field.value}
                disable={props.disabled}
                onChange={(item) => field.onChange(item.value)}
                renderRightIcon={() => (
                  <ChevronDown size={18} color="#64748B" />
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
// ================

export function MultipleSelectField<F extends FieldValues>(props: {
  control: Control<F>;
  name: Path<F>;
  label?: React.ReactNode;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <Controller
      control={props.control}
      name={props.name}
      render={({ field, fieldState }) => (
        <View className={cn("gap-1", props.className)}>
          {props.label && (
            <Text
              className={cn(
                "text-xs font-medium text-slate-700",
                props.labelClassName,
              )}
            >
              {props.label}
              {props.required && <Text className="text-red-500"> *</Text>}
            </Text>
          )}

          <MultiSelect
            items={props.options.map((item) => ({
              id: item.value,
              name: item.label,
            }))}
            uniqueKey="id"
            displayKey="name"
            hideSearch
            readOnlyHeadings
            selectedItems={(field.value as string[]) ?? []}
            onSelectedItemsChange={field.onChange}
            selectText={props.placeholder ?? "Select options"}
            disabled={props.disabled}
            IconRenderer={
              (({ name, size = 20, color = "#64748B" }: any) => {
                switch (name) {
                  case "search":
                    return <Search size={size} color={color} />;

                  case "keyboard-arrow-down":
                  case "arrow-drop-down":
                    return <ChevronDown size={size} color={color} />;

                  case "cancel":
                  case "close":
                    return <X size={size} color={color} />;

                  case "check":
                    return <Check size={size} color={color} />;

                  default:
                    return <ChevronDown size={size} color={color} />;
                }
              }) as any
            }
            styles={{
              selectToggle: {
                borderWidth: 1,
                borderColor: fieldState.error ? "#ef4444" : "#cbd5e1",
                borderRadius: 12,
                minHeight: 48,
                paddingHorizontal: 12,
                backgroundColor: "#ffffff",
              },
              selectToggleText: {
                color: "#0f172a",
                fontSize: 14,
              },
              chipContainer: {
                backgroundColor: "#e2e8f0",
                borderRadius: 20,
              },
              chipText: {
                color: "#0f172a",
              },
            }}
          />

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

// ============= SEARCHABLE DROP DOWN =============
export function SearchableSelectField<F extends FieldValues>({
  control,
  name,
  label,
  options,
  placeholder,
  required,
  disabled,
  className,
  labelClassName,
}: {
  control: Control<F>;
  name: Path<F>;
  label?: React.ReactNode;
  options: {
    label: string;
    value: string | number;
  }[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <View className={cn("gap-1", className)}>
          {label && (
            <Text
              className={cn(
                "text-xs font-medium text-slate-700",
                labelClassName,
              )}
            >
              {label}
              {required && <Text className="text-red-500"> *</Text>}
            </Text>
          )}

          <Dropdown
            style={{
              borderWidth: 1,
              borderColor: fieldState.error ? "#ef4444" : "#cbd5e1",
              borderRadius: 12,
              minHeight: 50,
              paddingHorizontal: 12,
              backgroundColor: "#fff",
            }}
            placeholderStyle={{
              color: "#94a3b8",
            }}
            selectedTextStyle={{
              color: "#0f172a",
            }}
            inputSearchStyle={{
              borderRadius: 10,
            }}
            containerStyle={{
              borderRadius: 16,
            }}
            itemContainerStyle={{
              borderRadius: 10,
            }}
            search
            searchPlaceholder="Search..."
            data={options}
            labelField="label"
            valueField="value"
            placeholder={placeholder ?? "Select"}
            value={field.value}
            disable={disabled}
            onChange={(item) => field.onChange(item.value)}
          />

          {fieldState.error && (
            <Text className="text-xs text-red-500">
              {fieldState.error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
}
