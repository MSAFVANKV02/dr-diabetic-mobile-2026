import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export type DialogVariant = "danger" | "warning" | "primary" | "info";

export interface ConfirmDialogProps {
  /** Optional trigger element — clicking it automatically opens the dialog */
  trigger?: React.ReactElement<{ onPress?: () => void; disabled?: boolean }>;
  /** Optional controlled visibility (used when opened via state instead of trigger) */
  visible?: boolean;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: DialogVariant;
  isLoading?: boolean;
  hideCancel?: boolean;
  disabled?: boolean;
  iconName?: keyof typeof Ionicons.glyphMap;
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
}

const VARIANT_STYLES: Record<
  DialogVariant,
  {
    iconBg: string;
    iconColor: string;
    defaultIcon: keyof typeof Ionicons.glyphMap;
    confirmBtn: string;
    confirmText: string;
  }
> = {
  danger: {
    iconBg: "bg-red-100 dark:bg-red-950",
    iconColor: "#DC2626",
    defaultIcon: "trash-outline",
    confirmBtn: "bg-red-600 active:bg-red-700",
    confirmText: "text-white",
  },
  warning: {
    iconBg: "bg-amber-100 dark:bg-amber-950",
    iconColor: "#D97706",
    defaultIcon: "alert-circle-outline",
    confirmBtn: "bg-amber-600 active:bg-amber-700",
    confirmText: "text-white",
  },
  primary: {
    iconBg: "bg-primary-100 dark:bg-primary-950",
    iconColor: "#0D9488",
    defaultIcon: "checkmark-circle-outline",
    confirmBtn: "bg-primary active:bg-primary-700",
    confirmText: "text-white",
  },
  info: {
    iconBg: "bg-secondary-100 dark:bg-secondary-950",
    iconColor: "#0284C7",
    defaultIcon: "information-circle-outline",
    confirmBtn: "bg-secondary active:bg-secondary-700",
    confirmText: "text-white",
  },
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  trigger,
  visible,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "primary",
  isLoading = false,
  hideCancel = false,
  disabled = false,
  iconName,
  onConfirm,
  onCancel,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);

  const isControlled = visible !== undefined;
  const isOpen = isControlled ? visible : internalOpen;

  const theme = VARIANT_STYLES[variant];

  const triggerHaptic = () => {
    if (Platform.OS === "web") return;
    if (variant === "danger") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const openDialog = () => {
    if (disabled || isLoading) return;
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (!isControlled) {
      setInternalOpen(true);
    }
  };

  const closeDialog = () => {
    if (isLoading) return;
    if (!isControlled) {
      setInternalOpen(false);
    }
    onCancel?.();
  };

  const handleConfirm = async () => {
    if (isLoading) return;
    triggerHaptic();
    await onConfirm();
    if (!isControlled) {
      setInternalOpen(false);
    }
  };

  // Clone trigger and attach onPress if provided
  const renderedTrigger = trigger
    ? React.cloneElement(trigger, {
        disabled: disabled || isLoading || trigger.props.disabled,
        onPress: () => {
          trigger.props.onPress?.();
          openDialog();
        },
      })
    : null;

  return (
    <>
      {renderedTrigger}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeDialog}
      >
        <Pressable
          onPress={closeDialog}
          className="flex-1 bg-black/50 items-center justify-center px-5"
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-xl"
          >
            {/* Icon Badge */}
            <View
              className={`w-12 h-12 rounded-2xl items-center justify-center mb-3.5 ${theme.iconBg}`}
            >
              <Ionicons
                name={iconName ?? theme.defaultIcon}
                size={24}
                color={theme.iconColor}
              />
            </View>

            {/* Title & Description */}
            <Text className="text-lg font-extrabold text-slate-900 dark:text-white">
              {title}
            </Text>

            {description ? (
              <Text className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-5">
                {description}
              </Text>
            ) : null}

            {/* Action Buttons */}
            <View className="flex-row gap-2.5 mt-6">
              {!hideCancel && (
                <TouchableOpacity
                  disabled={isLoading}
                  onPress={closeDialog}
                  activeOpacity={0.75}
                  className="flex-1 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 items-center justify-center"
                >
                  <Text className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    {cancelText}
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                disabled={isLoading}
                onPress={handleConfirm}
                activeOpacity={0.8}
                className={`flex-1 h-11 rounded-xl flex-row items-center justify-center gap-2 ${
                  theme.confirmBtn
                } ${isLoading ? "opacity-75" : ""}`}
              >
                {isLoading && <ActivityIndicator size="small" color="#FFFFFF" />}
                <Text className={`text-sm font-bold ${theme.confirmText}`}>
                  {confirmText}
                </Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};