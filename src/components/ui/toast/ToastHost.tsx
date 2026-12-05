import { usePathname } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-react-native";
import {
  appToast,
  consumeToastPersistOnNavigation,
  registerToastListener,
  ToastPayload,
} from "@/utils/toast";

const VARIANT_STYLES = {
  success: {
    border: "border-green-200",
    badgeBg: "bg-green-100",
    icon: <CheckCircle2 size={23} color="#16A34A" />,
  },
  error: {
    border: "border-red-200",
    badgeBg: "bg-red-100",
    icon: <XCircle size={23} color="#DC2626" />,
  },
  warning: {
    border: "border-amber-200",
    badgeBg: "bg-amber-100",
    icon: <AlertTriangle size={23} color="#D97706" />,
  },
  info: {
    border: "border-blue-200",
    badgeBg: "bg-blue-100",
    icon: <Info size={23} color="#2563EB" />,
  },
};

export default function AppToast() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const [toast, setToast] = useState<ToastPayload | null>(null);

  useEffect(() => {
    registerToastListener(setToast);
    return () => registerToastListener(null);
  }, []);

  // Dismiss any active toast when navigating to another page
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (consumeToastPersistOnNavigation()) {
        return;
      }
      appToast.hide();
    }
  }, [pathname]);

  if (!toast) return null;

  const variant = VARIANT_STYLES[toast.type];

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        top: 55,
        left: 0,
        right: 0,
        zIndex: 99999,
        elevation: 99999,
        alignItems: "center",
      }}
    >
      <Animated.View
        key={toast.id}
        entering={FadeInUp.duration(180)}
        exiting={FadeOutUp.duration(180)}
        style={{ width: "92%" }}
      >
        <Pressable
          onPress={appToast.hide}
          className={`flex-row items-center rounded-2xl border ${variant.border} bg-white p-4 shadow-lg`}
        >
          <View
            className={`mr-3 h-11 w-11 items-center justify-center rounded-full ${variant.badgeBg}`}
          >
            {variant.icon}
          </View>
          <View className="flex-1">
            <Text className="text-[15px] font-bold text-gray-900">
              {toast.title}
            </Text>
            {!!toast.description && (
              <Text className="mt-1 text-sm text-gray-500">
                {toast.description}
              </Text>
            )}
          </View>
          <TouchableOpacity
            onPress={appToast.hide}
            hitSlop={12}
            className="ml-2 p-1"
          >
            <X size={17} color="#9CA3AF" />
          </TouchableOpacity>
        </Pressable>
      </Animated.View>
    </View>
  );
}