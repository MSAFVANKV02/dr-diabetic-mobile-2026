import { Feather, Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { loginSchema, type LoginFormValues } from "@/schema/auth/login.schema";

import { useAppDispatch, useAppSelector } from "@/providers/redux/hook";
import {
  clearAuthError,
  loginUserAction,
} from "@/providers/redux/slices/authSlice";

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { isLoading, error } = useAppSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);

  // `any` avoids the ScrollView instance typing error on newer React Native
  const scrollRef = useRef<any>(null);
  const cardY = useRef(0);
  const emailY = useRef(0);
  const passwordY = useRef(0);

  // Scroll the focused field near the top, after the keyboard has opened
  const scrollToField = (fieldY: number) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        y: Math.max(cardY.current + fieldY - 120, 0),
        animated: true,
      });
    }, 250);
  };

  // Clear shared auth error whenever entering or leaving this screen
  useFocusEffect(
    useCallback(() => {
      dispatch(clearAuthError());
      return () => {
        dispatch(clearAuthError());
      };
    }, [dispatch]),
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      emailOrPhone: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await dispatch(
        loginUserAction({
          emailOrPhone: values.emailOrPhone.trim(),
          password: values.password,
        }),
      ).unwrap();

      router.replace("/(tabs)");
    } catch (err) {
      console.log("Login error:", err);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Full-screen soft pastel background */}
      <LinearGradient
        colors={["#FFFFFF", "#F1EAFB", "#DDF1F8"]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />

      {/* Decorative floating orbs */}
      <View
        pointerEvents="none"
        className="absolute rounded-full bg-[#C9B8F5]/50"
        style={{ top: insets.top + 40, right: 48, height: 34, width: 34 }}
      />
      <View
        pointerEvents="none"
        className="absolute rounded-full bg-[#B9D7F5]/60"
        style={{ top: insets.top + 120, left: 36, height: 26, width: 26 }}
      />
      <View
        pointerEvents="none"
        className="absolute rounded-full bg-[#E7D3F2]/60"
        style={{ top: insets.top + 150, right: 20, height: 64, width: 64 }}
      />

      <KeyboardAvoidingView className="flex-1" behavior="padding">
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerClassName="flex-grow"
        >
          {/* justify-end pins the card to the bottom */}
          <View className="flex-1 justify-end">
            {/* Header takes all the leftover space above the card */}
            <View
              className="flex-1 items-center justify-center px-6"
              style={{ paddingTop: insets.top + 24, paddingBottom: 40 }}
            >
              <View className="h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
                <Feather name="heart" size={32} color="#A78BFA" />
              </View>

              <Text className="mt-5 text-3xl font-extrabold tracking-tight text-[#0B0B14]">
                DR <Text className="text-[#A78BFA]">Diabetic</Text>
              </Text>
            </View>

            {/* Stacked layer behind the card */}
            <View
              className="mx-5 h-3 rounded-t-[28px] bg-white/60"
              style={{ marginBottom: -1 }}
            />

            {/* White card wraps its content */}
            <View
              className="rounded-t-[32px] bg-white px-6 pt-7"
              style={{ paddingBottom: insets.bottom + 24 }}
              onLayout={(e) => {
                cardY.current = e.nativeEvent.layout.y;
              }}
            >
              <Feather name="heart" size={22} color="#0B0B14" />

              <Text className="mb-6 mt-3 text-[26px] font-extrabold text-[#0B0B14]">
                Welcome To <Text className="text-[#A78BFA]">DR Diabetic</Text>
              </Text>

              {/* Social buttons */}
              <View className="mb-6 flex-row gap-3">
                <Pressable
                  onPress={() => {}}
                  className="flex-1 flex-row items-center justify-center rounded-full bg-[#F4F5F7] py-4 active:bg-[#E9EBEF]"
                >
                  <Ionicons name="logo-google" size={18} color="#4285F4" />
                  <Text className="ml-2 font-medium text-[#26343C]">
                    Google
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {}}
                  className="flex-1 flex-row items-center justify-center rounded-full bg-[#F4F5F7] py-4 active:bg-[#E9EBEF]"
                >
                  <Ionicons name="logo-apple" size={20} color="#111827" />
                  <Text className="ml-2 font-medium text-[#26343C]">Apple</Text>
                </Pressable>
              </View>

              {/* Email / Phone */}
              <View
                onLayout={(e) => {
                  emailY.current = e.nativeEvent.layout.y;
                }}
              >
                <Controller
                  control={control}
                  name="emailOrPhone"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View
                      className={`flex-row items-center border-b ${
                        errors.emailOrPhone
                          ? "border-red-400"
                          : "border-[#E5E7EB]"
                      }`}
                    >
                      <TextInput
                        className="flex-1 py-4 text-base text-[#0B0B14]"
                        placeholder="Enter email or phone"
                        placeholderTextColor="#9CA3AF"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        onFocus={() => scrollToField(emailY.current)}
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="email-address"
                        returnKeyType="next"
                      />
                    </View>
                  )}
                />
                {errors.emailOrPhone && (
                  <Text className="mt-2 text-xs text-red-500">
                    {errors.emailOrPhone.message}
                  </Text>
                )}
              </View>

              {/* Password */}
              <View
                className="mt-2"
                onLayout={(e) => {
                  passwordY.current = e.nativeEvent.layout.y;
                }}
              >
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View
                      className={`flex-row items-center border-b ${
                        errors.password ? "border-red-400" : "border-[#E5E7EB]"
                      }`}
                    >
                      <TextInput
                        className="flex-1 py-4 text-base text-[#0B0B14]"
                        placeholder="Password"
                        placeholderTextColor="#9CA3AF"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        onFocus={() => scrollToField(passwordY.current)}
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        returnKeyType="done"
                        onSubmitEditing={() => void handleSubmit(onSubmit)()}
                      />

                      <Pressable
                        onPress={() => setShowPassword((prev) => !prev)}
                        hitSlop={10}
                        className="px-1 py-3"
                      >
                        <Feather
                          name={showPassword ? "eye-off" : "eye"}
                          size={19}
                          color="#9CA3AF"
                        />
                      </Pressable>
                    </View>
                  )}
                />
                {errors.password && (
                  <Text className="mt-2 text-xs text-red-500">
                    {errors.password.message}
                  </Text>
                )}
              </View>

              {/* Forgot Password */}
              <Pressable
                onPress={() => router.push("/(auth)/forgot-password")}
                className="mb-6 mt-3 self-end"
              >
                <Text className="text-sm font-medium text-[#A78BFA]">
                  Forgot password?
                </Text>
              </Pressable>

              {/* API Error */}
              {!!error && (
                <View className="mb-4 rounded-xl bg-red-50 px-4 py-3">
                  <Text className="text-sm text-red-600">{error}</Text>
                </View>
              )}

              {/* Submit */}
              <Pressable
                disabled={isLoading}
                onPress={() => void handleSubmit(onSubmit)()}
                className={`items-center justify-center rounded-full py-5 ${
                  isLoading
                    ? "bg-[#6B6B78]"
                    : "bg-[#0B0B14] active:bg-[#23232F]"
                }`}
              >
                <Text className="text-base font-semibold text-white">
                  {isLoading ? "Signing in..." : "Sign in"}
                </Text>
              </Pressable>

              {/* Register */}
              <View className="mt-6 flex-row justify-center">
                <Text className="text-sm text-[#9CA3AF]">
                  Don't have an account?{" "}
                </Text>
                <Pressable onPress={() => router.push("/(auth)/register")}>
                  <Text className="text-sm font-semibold text-[#A78BFA]">
                    Create account
                  </Text>
                </Pressable>
              </View>

              {/* Terms */}
              <Text className="mt-6 text-center text-xs text-[#9CA3AF]">
                I agree to the Terms & Privacy Policy.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}