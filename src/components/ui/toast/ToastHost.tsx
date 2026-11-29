import { Feather } from "@expo/vector-icons";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, PanResponder, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { subscribeToast, type ToastItem, type ToastType } from "@/utils/toast";

const VARIANTS: Record<
  ToastType,
  { icon: keyof typeof Feather.glyphMap; color: string; bg: string }
> = {
  success: { icon: "check-circle", color: "#16A34A", bg: "#DCFCE7" },
  error: { icon: "x-circle", color: "#DC2626", bg: "#FEE2E2" },
  warning: { icon: "alert-triangle", color: "#D97706", bg: "#FEF3C7" },
  info: { icon: "info", color: "#7C3AED", bg: "#EDE9FE" },
};

export default function ToastHost() {
  const insets = useSafeAreaInsets();
  const [item, setItem] = useState<ToastItem | null>(null);

  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-150)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const dismiss = useCallback(
    (toX = 0, toY = -150) => {
      clearTimer();
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: toX,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: toY,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        // finished is false if a new toast interrupted this animation
        if (finished) setItem(null);
      });
    },
    [clearTimer, opacity, translateX, translateY],
  );

  const startTimer = useCallback(
    (ms: number) => {
      clearTimer();
      timer.current = setTimeout(() => dismiss(), ms);
    },
    [clearTimer, dismiss],
  );

  const snapBack = useCallback(() => {
    Animated.parallel([
      Animated.spring(translateX, { toValue: 0, useNativeDriver: true }),
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true }),
    ]).start();
    startTimer(2000);
  }, [startTimer, translateX, translateY]);

  // Listen for toast.success / error / warning / info calls
  useEffect(() => {
    return subscribeToast((next) => {
      if (!next) {
        dismiss();
        return;
      }

      clearTimer();
      translateX.setValue(0);
      translateY.setValue(-150);
      opacity.setValue(0);
      setItem(next);

      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 6,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start();

      startTimer(next.duration);
    });
  }, [clearTimer, dismiss, opacity, startTimer, translateX, translateY]);

  // Swipe up, left or right to dismiss
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 6 || Math.abs(g.dy) > 6,
      onPanResponderGrant: () => clearTimer(),
      onPanResponderMove: (_, g) => {
        translateX.setValue(g.dx);
        translateY.setValue(Math.min(g.dy, 0));
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy < -25) {
          dismiss(0, -150);
        } else if (Math.abs(g.dx) > 70) {
          dismiss(Math.sign(g.dx) * 500, 0);
        } else {
          snapBack();
        }
      },
      onPanResponderTerminate: () => snapBack(),
    }),
  ).current;

  if (!item) return null;

  const { icon, color, bg } = VARIANTS[item.type];

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        top: insets.top + 8,
        left: 0,
        right: 0,
        alignItems: "center",
        zIndex: 9999,
        elevation: 9999,
      }}
    >
      <Animated.View
        {...panResponder.panHandlers}
        style={{
          width: "90%",
          opacity,
          transform: [{ translateX }, { translateY }],
        }}
      >
        <Pressable
          onPress={() => dismiss()}
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#FFFFFF",
            borderRadius: 20,
            paddingVertical: 14,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderColor: "#F1F1F4",
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 4 },
            elevation: 6,
          }}
        >
          <View
            style={{
              height: 40,
              width: 40,
              borderRadius: 20,
              backgroundColor: bg,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Feather name={icon} size={20} color={color} />
          </View>

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text
              numberOfLines={2}
              style={{ fontSize: 15, fontWeight: "700", color: "#0B0B14" }}
            >
              {item.title}
            </Text>
            {!!item.message && (
              <Text
                numberOfLines={3}
                style={{ marginTop: 2, fontSize: 13, color: "#6B7280" }}
              >
                {item.message}
              </Text>
            )}
          </View>

          <Pressable
            onPress={() => dismiss()}
            hitSlop={12}
            style={{ marginLeft: 8 }}
          >
            <Feather name="x" size={18} color="#9CA3AF" />
          </Pressable>
        </Pressable>
      </Animated.View>
    </View>
  );
}