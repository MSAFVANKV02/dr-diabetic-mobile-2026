import { usePathname } from "expo-router";
import { useEffect, useRef } from "react";
import Toast from "react-native-toast-message";
import { View, Text } from "react-native";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
} from "lucide-react-native";
import { appToast, consumeToastPersistOnNavigation } from "@/utils/toast";

const TOAST_ANIMATION_CONFIG = {
  enter: { type: "timing" as const, duration: 120 },
  exit: { type: "timing" as const, duration: 120 },
};

const toastConfig = {
  success: ({ text1, text2 }: any) => (
    <View className="mx-4 w-[92%] flex-row items-center rounded-2xl border border-green-200 bg-white p-4 shadow-lg">
      <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-green-100">
        <CheckCircle2 size={23} color="#16A34A" />
      </View>
      <View className="flex-1">
        <Text className="text-[15px] font-bold text-gray-900">{text1}</Text>
        {!!text2 && <Text className="mt-1 text-sm text-gray-500">{text2}</Text>}
      </View>
    </View>
  ),

  error: ({ text1, text2 }: any) => (
    <View className="mx-4 w-[92%] flex-row items-center rounded-2xl border border-red-200 bg-white p-4 shadow-lg">
      <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-red-100">
        <XCircle size={23} color="#DC2626" />
      </View>
      <View className="flex-1">
        <Text className="text-[15px] font-bold text-gray-900">{text1}</Text>
        {!!text2 && <Text className="mt-1 text-sm text-gray-500">{text2}</Text>}
      </View>
    </View>
  ),

  warning: ({ text1, text2 }: any) => (
    <View className="mx-4 w-[92%] flex-row items-center rounded-2xl border border-amber-200 bg-white p-4 shadow-lg">
      <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-amber-100">
        <AlertTriangle size={23} color="#D97706" />
      </View>
      <View className="flex-1">
        <Text className="text-[15px] font-bold text-gray-900">{text1}</Text>
        {!!text2 && <Text className="mt-1 text-sm text-gray-500">{text2}</Text>}
      </View>
    </View>
  ),

  info: ({ text1, text2 }: any) => (
    <View className="mx-4 w-[92%] flex-row items-center rounded-2xl border border-blue-200 bg-white p-4 shadow-lg">
      <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-blue-100">
        <Info size={23} color="#2563EB" />
      </View>
      <View className="flex-1">
        <Text className="text-[15px] font-bold text-gray-900">{text1}</Text>
        {!!text2 && <Text className="mt-1 text-sm text-gray-500">{text2}</Text>}
      </View>
    </View>
  ),
};

export default function AppToast() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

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

  return (
    <Toast
      config={toastConfig}
      position="top"
      topOffset={55}
      visibilityTime={2500}
      autoHide
      swipeable
      animationConfig={TOAST_ANIMATION_CONFIG}
      onPress={appToast.hide}
    />
  );
}
