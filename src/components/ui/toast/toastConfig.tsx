import { Feather } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
  Animated,
  PanResponder,
  Pressable,
  Text,
  View,
} from "react-native";
import type { ToastConfig } from "react-native-toast-message";

type Variant = "success" | "error" | "warning" | "info";

const VARIANTS: Record<
  Variant,
  { icon: keyof typeof Feather.glyphMap; color: string; bg: string }
> = {
  success: { icon: "check-circle", color: "#16A34A", bg: "#DCFCE7" },
  error: { icon: "x-circle", color: "#DC2626", bg: "#FEE2E2" },
  warning: { icon: "alert-triangle", color: "#D97706", bg: "#FEF3C7" },
  info: { icon: "info", color: "#7C3AED", bg: "#EDE9FE" },
};

type ToastCardProps = {
  variant: Variant;
  text1?: string;
  text2?: string;
  hide: () => void;
};

function ToastCard({ variant, text1, text2, hide }: ToastCardProps) {
  const { icon, color, bg } = VARIANTS[variant];

  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const hideRef = useRef(hide);
  hideRef.current = hide;

  // Reset position whenever a new toast is shown
  useEffect(() => {
    pan.setValue({ x: 0, y: 0 });
  }, [text1, text2, pan]);

  const dismiss = (x: number, y: number) => {
    Animated.timing(pan, {
      toValue: { x, y },
      duration: 180,
      useNativeDriver: true,
    }).start(() => hideRef.current());
  };

  const panResponder = useRef(
    PanResponder.create({
      // Capture variant so the swipe wins over the Pressable inside
      onMoveShouldSetPanResponderCapture: (_, g) =>
        Math.abs(g.dx) > 8 || Math.abs(g.dy) > 8,
      onPanResponderMove: (_, g) => {
        // allow sideways drag and upward drag only
        pan.setValue({ x: g.dx, y: Math.min(g.dy, 0) });
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy < -30) {
          dismiss(0, -200);
        } else if (g.dx > 80) {
          dismiss(500, 0);
        } else if (g.dx < -80) {
          dismiss(-500, 0);
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={{
        width: "90%",
        transform: [{ translateX: pan.x }, { translateY: pan.y }],
      }}
    >
      <Pressable
        onPress={hide}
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
          {!!text1 && (
            <Text
              numberOfLines={2}
              style={{ fontSize: 15, fontWeight: "700", color: "#0B0B14" }}
            >
              {text1}
            </Text>
          )}
          {!!text2 && (
            <Text
              numberOfLines={3}
              style={{ marginTop: 2, fontSize: 13, color: "#6B7280" }}
            >
              {text2}
            </Text>
          )}
        </View>

        {/* Close button */}
        <Pressable onPress={hide} hitSlop={12} style={{ marginLeft: 8 }}>
          <Feather name="x" size={18} color="#9CA3AF" />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}

export const toastConfig: ToastConfig = {
  success: (props) => <ToastCard variant="success" {...props} />,
  error: (props) => <ToastCard variant="error" {...props} />,
  warning: (props) => <ToastCard variant="warning" {...props} />,
  info: (props) => <ToastCard variant="info" {...props} />,
};