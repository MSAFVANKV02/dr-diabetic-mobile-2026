import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Plus, X } from "lucide-react-native";
import { FieldValues, Path, useWatch, UseFormReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

type Props<T extends FieldValues> = {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: React.ReactNode;
  placeholder?: string;
  required?: boolean;
  className?: string;
  labelClassName?: string;
  addButtonLabel?: string;
};

const BulletPointsField = <T extends FieldValues>({
  form,
  name,
  label,
  placeholder = "Add a point",
  required,
  className,
  labelClassName,
  addButtonLabel = "Add",
}: Props<T>) => {
  const [inputValue, setInputValue] = useState("");

  const points = (useWatch({
    control: form.control,
    name,
  }) ?? []) as string[];

  const fieldError = name
    .split(".")
    .reduce<any>((acc, key) => acc?.[key], form.formState.errors)?.message;

  const updatePoints = (nextPoints: string[]) => {
    form.setValue(name, nextPoints as any, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const addPoint = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) return;

    updatePoints([...points, trimmedValue]);

    setInputValue("");
  };

  const removePoint = (indexToRemove: number) => {
    updatePoints(
      points.filter((_, index) => index !== indexToRemove)
    );
  };

  return (
    <View className={cn("gap-2", className)}>
      {label && (
        <Text
          className={cn(
            "text-xs font-medium uppercase text-slate-700",
            labelClassName
          )}
        >
          {label}
          {required && (
            <Text className="text-red-500"> *</Text>
          )}
        </Text>
      )}

      <View className="flex-row gap-2">
        <TextInput
          value={inputValue}
          onChangeText={setInputValue}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3"
          onSubmitEditing={addPoint}
          returnKeyType="done"
        />

        <TouchableOpacity
          onPress={addPoint}
          className="flex-row items-center justify-center rounded-xl border border-slate-300 bg-white px-4"
        >
          <Plus size={16} color="#0F172A" />
          <Text className="ml-1 font-medium">
            {addButtonLabel}
          </Text>
        </TouchableOpacity>
      </View>

      {points.length > 0 && (
        <View className="rounded-xl border border-slate-200 bg-white p-4">
          {points.map((point, index) => (
            <View
              key={`${name}-${index}-${point}`}
              className="mb-2 flex-row items-start justify-between"
            >
              <Text className="flex-1 text-sm text-slate-700">
                • {point}
              </Text>

              <TouchableOpacity
                onPress={() => removePoint(index)}
              >
                <X
                  size={18}
                  color="#EF4444"
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {fieldError && (
        <Text className="text-xs text-red-500">
          {String(fieldError)}
        </Text>
      )}
    </View>
  );
};

export default BulletPointsField;