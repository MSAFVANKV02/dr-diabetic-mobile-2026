// app/(tabs)/index.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import {
  Alert,
  Linking,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { useAppSelector } from "@/providers/redux/hook";

interface MedicationItem {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  taken: boolean;
  type: "insulin" | "pill";
}

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon"; // or "Good Noon"
  if (hour >= 17 && hour < 21) return "Good Evening";
  return "Good Night";
};

export default function HomeScreen() {
  const { user, isLoading } = useAppSelector((state) => state.auth);

  const [glucoseReading, setGlucoseReading] = useState({
    value: 118,
    unit: "mg/dL",
    context: "Fasting",
    time: "Today, 7:30 AM",
    status: "In Target Range",
    HbA1c: "6.4%",
  });

  const [medications, setMedications] = useState<MedicationItem[]>([
    {
      id: "1",
      name: "Insulin Glargine (Lantus)",
      dosage: "14 Units • Subcutaneous",
      timing: "8:00 AM (Before Breakfast)",
      taken: true,
      type: "insulin",
    },
    {
      id: "2",
      name: "Metformin Hydrochloride",
      dosage: "500 mg • 1 Tablet",
      timing: "1:30 PM (After Lunch)",
      taken: false,
      type: "pill",
    },
    {
      id: "3",
      name: "Empagliflozin (Jardiance)",
      dosage: "10 mg • 1 Tablet",
      timing: "8:00 PM (After Dinner)",
      taken: false,
      type: "pill",
    },
  ]);

  const toggleMedication = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setMedications((prev) =>
      prev.map((med) => (med.id === id ? { ...med, taken: !med.taken } : med)),
    );
  };

  const handleEmergencyCall = () => {
    Alert.alert(
      "Diabetic Emergency Helpline",
      "Connect to 24/7 Hospital Endocrinology & Hypoglycemia Emergency Response?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Call Hospital",
          style: "destructive",
          onPress: () => Linking.openURL("tel:108"),
        },
      ],
    );
  };

  const handleQuickLogGlucose = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "Log Blood Glucose",
      "Select a sample reading to simulate logging:",
      [
        {
          text: "98 mg/dL (Fasting)",
          onPress: () =>
            setGlucoseReading({
              ...glucoseReading,
              value: 98,
              context: "Fasting",
              time: "Just now",
              status: "Optimal",
            }),
        },
        {
          text: "142 mg/dL (Post-Meal)",
          onPress: () =>
            setGlucoseReading({
              ...glucoseReading,
              value: 142,
              context: "2 hrs Post-Meal",
              time: "Just now",
              status: "Normal Post-Meal",
            }),
        },
        { text: "Cancel", style: "cancel" },
      ],
    );
  };

  const quickServices = [
    {
      id: "book",
      label: "Diabetologist",
      sub: "Book Visit",
      icon: "doctor",
      iconColor: "#0284C7",
      boxClass: "bg-sky-100 dark:bg-sky-950",
    },
    {
      id: "labs",
      label: "Lab Reports",
      sub: "HbA1c & Lipid",
      icon: "test-tube",
      iconColor: "#7C3AED",
      boxClass: "bg-violet-100 dark:bg-violet-950",
    },
    {
      id: "pharmacy",
      label: "Insulin Refill",
      sub: "Hospital Pharm",
      icon: "medical-bag",
      iconColor: "#059669",
      boxClass: "bg-emerald-100 dark:bg-emerald-950",
    },
    {
      id: "diet",
      label: "Dietitian",
      sub: "Meal Planner",
      icon: "food-apple-outline",
      iconColor: "#D97706",
      boxClass: "bg-amber-100 dark:bg-amber-950",
    },
  ];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#0D9488", dark: "#115E59" }}
      headerImage={
        <View className="flex-1 pt-14 px-5 pb-8 justify-between">
          <View className="absolute w-60 h-60 rounded-full bg-white/10 -top-14 -right-12" />

          <View className="flex-row justify-between items-start">
            <View>
              <View className="flex-row items-center gap-1.5 mb-1.5">
                <MaterialCommunityIcons
                  name="hospital-building"
                  size={14}
                  color="#5EEAD4"
                />
                <Text className="text-teal-200 text-[11px] font-bold tracking-wider">
                  DR. DIABETIC SPECIALTY HOSPITAL
                </Text>
              </View>
              <Text className="text-white text-2xl font-bold">
                {getGreeting()},
              </Text>
              <Text className="text-white text-xl">
                {user?.fullName || "Patient"}
              </Text>
              <Text className="text-teal-100 text-xs mt-0.5">
                {format(new Date(), "EEEE, MMMM d, yyyy")}
              </Text>
            </View>

            <TouchableOpacity
              className="flex-row items-center bg-red-500 px-3 py-2 rounded-full gap-1 shadow-sm"
              onPress={handleEmergencyCall}
              activeOpacity={0.8}
            >
              <Ionicons name="call" size={15} color="#FFFFFF" />
              <Text className="text-white font-extrabold text-xs">SOS</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-black/20 py-1.5 px-3 rounded-lg self-start">
            <Text className="text-teal-50 text-xs font-medium">
              UHID: #DB-2026-8841 • Care Plan: Type 2 Intensive
            </Text>
          </View>
        </View>
      }
    >
      {/* 1. Primary Blood Glucose Monitor Card */}
      <View className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center gap-2.5">
            <View className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-950 items-center justify-center">
              <MaterialCommunityIcons
                name="water-check"
                size={22}
                color="#0D9488"
              />
            </View>
            <View>
              <Text className="text-base font-semibold text-slate-900 dark:text-white">
                Blood Glucose Status
              </Text>
              <Text className="text-xs text-slate-500 dark:text-slate-400">
                {glucoseReading.context} • {glucoseReading.time}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center bg-green-100 dark:bg-green-950 px-2.5 py-1 rounded-full gap-1.5">
            <View className="w-2 h-2 rounded-full bg-green-600" />
            <Text className="text-green-800 dark:text-green-300 text-[11px] font-bold">
              {glucoseReading.status}
            </Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center my-4">
          <View className="flex-row items-baseline gap-2">
            <Text className="text-5xl font-extrabold text-teal-600 dark:text-teal-400">
              {glucoseReading.value}
            </Text>
            <View>
              <Text className="text-sm font-bold text-slate-700 dark:text-slate-300">
                {glucoseReading.unit}
              </Text>
              <Text className="text-[11px] text-slate-500 dark:text-slate-400">
                Target: 80–130
              </Text>
            </View>
          </View>

          <TouchableOpacity
            className="flex-row items-center bg-teal-600 px-3.5 py-2.5 rounded-xl gap-1.5"
            onPress={handleQuickLogGlucose}
            activeOpacity={0.85}
          >
            <Ionicons name="add-circle" size={18} color="#FFFFFF" />
            <Text className="text-white font-bold text-xs">Log Sugar</Text>
          </TouchableOpacity>
        </View>

        <View className="h-[1px] w-full bg-slate-200 dark:bg-slate-800 mb-3" />

        <View className="flex-row justify-between">
          <View className="items-center flex-1">
            <Text className="text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
              Est. HbA1c
            </Text>
            <Text className="text-sm font-semibold text-slate-900 dark:text-white">
              {glucoseReading.HbA1c}
            </Text>
          </View>
          <View className="items-center flex-1">
            <Text className="text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
              Time in Range
            </Text>
            <Text className="text-sm font-semibold text-slate-900 dark:text-white">
              84% (7d)
            </Text>
          </View>
          <View className="items-center flex-1">
            <Text className="text-[11px] text-slate-500 dark:text-slate-400 mb-0.5">
              Daily Carbs
            </Text>
            <Text className="text-sm font-semibold text-slate-900 dark:text-white">
              110 / 180g
            </Text>
          </View>
        </View>
      </View>

      {/* 2. Hospital Services Quick Grid */}
      <View>
        <Text className="text-lg font-bold text-slate-900 dark:text-white mb-3">
          Hospital & Care Services
        </Text>

        <View className="flex-row flex-wrap justify-between gap-y-3">
          {quickServices.map((item) => (
            <TouchableOpacity
              key={item.id}
              className="w-[48%] p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 gap-1"
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(item.label, `Opening ${item.label} portal...`)
              }
            >
              <View
                className={`w-10 h-10 rounded-xl items-center justify-center mb-1 ${item.boxClass}`}
              >
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={22}
                  color={item.iconColor}
                />
              </View>
              <Text className="text-sm font-semibold text-slate-900 dark:text-white">
                {item.label}
              </Text>
              <Text className="text-xs text-slate-500 dark:text-slate-400">
                {item.sub}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 3. Upcoming Hospital Appointment Card */}
      <View>
        <Text className="text-lg font-bold text-slate-900 dark:text-white mb-3">
          Next Hospital Visit
        </Text>

        <View className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 gap-3.5">
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-950 items-center justify-center">
              <MaterialCommunityIcons
                name="stethoscope"
                size={24}
                color="#0D9488"
              />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-slate-900 dark:text-white">
                Dr. Aravind Menon, MD (Endocrinology)
              </Text>
              <Text className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Center for Diabetes & Foot Care • Block B, Room 204
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800">
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="calendar-outline" size={15} color="#0D9488" />
              <Text className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Thu, Nov 19, 2026
              </Text>
            </View>
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="time-outline" size={15} color="#0D9488" />
              <Text className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                10:30 AM (Fasting)
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* 4. Daily Insulin & Medication Schedule */}
      <View>
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-lg font-bold text-slate-900 dark:text-white">
            Today&apos;s Insulin & Meds
          </Text>
          <Text className="text-xs font-bold text-teal-600 dark:text-teal-400">
            {medications.filter((m) => m.taken).length}/{medications.length}{" "}
            Taken
          </Text>
        </View>

        <View className="gap-2.5">
          {medications.map((med) => (
            <Pressable
              key={med.id}
              onPress={() => toggleMedication(med.id)}
              className={`flex-row items-center p-3.5 rounded-2xl bg-white dark:bg-slate-900 border gap-3 ${
                med.taken
                  ? "border-teal-600 dark:border-teal-500"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <View
                className={`w-10 h-10 rounded-xl items-center justify-center ${
                  med.type === "insulin"
                    ? "bg-teal-100 dark:bg-teal-950"
                    : "bg-slate-100 dark:bg-slate-800"
                }`}
              >
                <MaterialCommunityIcons
                  name={med.type === "insulin" ? "needle" : "pill"}
                  size={20}
                  color="#0D9488"
                />
              </View>

              <View className="flex-1">
                <Text
                  className={`text-sm font-semibold ${
                    med.taken
                      ? "line-through text-slate-400 dark:text-slate-500"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {med.name}
                </Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {med.dosage}
                </Text>
                <Text className="text-[11px] text-teal-600 dark:text-teal-400 font-semibold mt-0.5">
                  {med.timing}
                </Text>
              </View>

              <Ionicons
                name={med.taken ? "checkmark-circle" : "ellipse-outline"}
                size={26}
                color={med.taken ? "#0D9488" : "#94A3B8"}
              />
            </Pressable>
          ))}
        </View>
      </View>

      {/* 5. Diabetic Foot Care Reminder */}
      <View className="flex-row items-center p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 gap-3 mb-2">
        <Ionicons name="footsteps-outline" size={22} color="#4F46E5" />
        <View className="flex-1">
          <Text className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            Daily Diabetic Foot Check
          </Text>
          <Text className="text-xs text-indigo-900/70 dark:text-indigo-200/70 mt-0.5">
            Inspect feet for blisters, redness, or swelling before bedtime.
          </Text>
        </View>
      </View>
    </ParallaxScrollView>
  );
}
