import { Feather } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Control, Controller, FieldErrors, useForm } from "react-hook-form";

import {
  KeyboardAvoidingView,
  KeyboardTypeOptions,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  registerSchema,
  type RegisterFormValues,
} from "@/schema/auth/register.schema";

import { useAppDispatch, useAppSelector } from "@/providers/redux/hook";
import {
  clearAuthError,
  registerUserAction,
} from "@/providers/redux/slices/authSlice";
import { appToast } from "@/utils/toast";

type FieldProps = {
  control: Control<RegisterFormValues>;
  errors: FieldErrors<RegisterFormValues>;
  name: keyof RegisterFormValues;
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: "next" | "done";
  maxLength?: number;
  secure?: boolean;
  onSubmitEditing?: () => void;
  onFieldFocus?: (y: number) => void;
};

function Field({
  control,
  errors,
  name,
  placeholder,
  keyboardType,
  returnKeyType = "next",
  maxLength,
  secure,
  onSubmitEditing,
  onFieldFocus,
}: FieldProps) {
  const [visible, setVisible] = useState(false);
  const y = useRef(0);
  const error = errors[name]?.message as string | undefined;

  return (
    <View
      className="mb-1"
      onLayout={(e) => {
        y.current = e.nativeEvent.layout.y;
      }}
    >
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <View
            className={`flex-row items-center border-b ${
              error ? "border-red-400" : "border-[#E5E7EB]"
            }`}
          >
            <TextInput
              className="flex-1 py-4 text-base text-[#0B0B14]"
              placeholder={placeholder}
              placeholderTextColor="#9CA3AF"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              onFocus={() => onFieldFocus?.(y.current)}
              autoCapitalize={name === "fullname" ? "words" : "none"}
              autoCorrect={false}
              keyboardType={keyboardType}
              returnKeyType={returnKeyType}
              maxLength={maxLength}
              secureTextEntry={secure && !visible}
              onSubmitEditing={onSubmitEditing}
            />

            {secure && (
              <Pressable
                onPress={() => setVisible((prev) => !prev)}
                hitSlop={10}
                className="px-1 py-3"
              >
                <Feather
                  name={visible ? "eye-off" : "eye"}
                  size={19}
                  color="#9CA3AF"
                />
              </Pressable>
            )}
          </View>
        )}
      />

      {!!error && <Text className="mt-2 text-xs text-red-500">{error}</Text>}
    </View>
  );
}

export default function RegisterScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { isLoading, error } = useAppSelector((state) => state.auth);

  // `any` avoids the ScrollView instance typing error on newer React Native
  const scrollRef = useRef<any>(null);
  const cardY = useRef(0);

  // Scroll the focused field near the top, after the keyboard has opened
  const scrollToField = (fieldY: number) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({
        y: Math.max(cardY.current + fieldY - 120, 0),
        animated: true,
      });
    }, 250);
  };

  // The auth error is shared with the login screen, so clear it on entry
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullname: "",
      email: "",
      mobileNumber: "",
      age: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await dispatch(
        registerUserAction({
          fullname: values.fullname.trim(),
          email: values.email.trim(),
          mobileNumber: values.mobileNumber.trim(),
          age: Number(values.age),
          password: values.password,
        }),
      ).unwrap();

      appToast.success({
        title: "Account created",
        description: "You can now sign in to continue.",
      });
      router.replace("/(auth)/login");
    } catch (err) {
      // unwrap() throws the string from rejectWithValue
      appToast.warning({
        title: "Permission Required",
        description: "Camera access is required to capture facial photos.",
      });
      appToast.error({
        title: "Registration failed",
        description:
          typeof err === "string"
            ? err
            : "Something went wrong. Please try again.",
      });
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
        style={{ top: insets.top + 100, left: 36, height: 26, width: 26 }}
      />
      <View
        pointerEvents="none"
        className="absolute rounded-full bg-[#E7D3F2]/60"
        style={{ top: insets.top + 120, right: 20, height: 64, width: 64 }}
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
            {/* Header fills the leftover space above the card */}
            <View
              className="flex-1 items-center justify-center px-6"
              style={{ paddingTop: insets.top + 16, paddingBottom: 28 }}
            >
              <View className="h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
                <Feather name="heart" size={28} color="#A78BFA" />
              </View>

              <Text className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B0B14]">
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

              <Text className="mb-4 mt-3 text-[26px] font-extrabold text-[#0B0B14]">
                Create your <Text className="text-[#A78BFA]">account</Text>
              </Text>

              <Field
                control={control}
                errors={errors}
                name="fullname"
                placeholder="Full name"
                onFieldFocus={scrollToField}
              />

              <Field
                control={control}
                errors={errors}
                name="email"
                placeholder="Email"
                keyboardType="email-address"
                onFieldFocus={scrollToField}
              />

              <Field
                control={control}
                errors={errors}
                name="mobileNumber"
                placeholder="Mobile number"
                keyboardType="phone-pad"
                // maxLength={10}
                onFieldFocus={scrollToField}
              />

              <Field
                control={control}
                errors={errors}
                name="age"
                placeholder="Age"
                keyboardType="number-pad"
                maxLength={3}
                onFieldFocus={scrollToField}
              />

              <Field
                control={control}
                errors={errors}
                name="password"
                placeholder="Password"
                secure
                onFieldFocus={scrollToField}
              />

              <Field
                control={control}
                errors={errors}
                name="confirmPassword"
                placeholder="Confirm password"
                secure
                returnKeyType="done"
                onSubmitEditing={() => void handleSubmit(onSubmit)()}
                onFieldFocus={scrollToField}
              />

              {/* API Error */}
              {!!error && (
                <View className="mt-4 rounded-xl bg-red-50 px-4 py-3">
                  <Text className="text-sm text-red-600">{error}</Text>
                </View>
              )}

              {/* Submit */}
              <Pressable
                disabled={isLoading}
                onPress={() => void handleSubmit(onSubmit)()}
                className={`mt-6 items-center justify-center rounded-full py-5 ${
                  isLoading
                    ? "bg-[#6B6B78]"
                    : "bg-[#0B0B14] active:bg-[#23232F]"
                }`}
              >
                <Text className="text-base font-semibold text-white">
                  {isLoading ? "Creating account..." : "Create account"}
                </Text>
              </Pressable>

              {/* Back to login */}
              <View className="mt-6 flex-row justify-center">
                <Text className="text-sm text-[#9CA3AF]">
                  Already have an account?{" "}
                </Text>
                <Pressable onPress={() => router.back()}>
                  <Text className="text-sm font-semibold text-[#A78BFA]">
                    Sign in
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
