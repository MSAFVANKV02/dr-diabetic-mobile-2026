// components/tabs/gluco-meter-page/types-and-schema.ts
import { z } from "zod";

export const GLUCO_SLOTS = [
  { label: "Fasting", value: "fasting" },
  { label: "Morning", value: "morning" },
  { label: "Noon", value: "noon" },
  { label: "Evening", value: "evening" },
  { label: "Night", value: "night" },
] as const;

export type GlucoSlotType = (typeof GLUCO_SLOTS)[number]["value"];

export const glucoFormSchema = z.object({
  glucoseValue: z
    .union([z.string(), z.number()])
    .transform((val) => String(val).trim())
    .refine((val) => val.length > 0 && !isNaN(Number(val)), {
      message: "Please enter a valid glucose reading",
    })
    .refine((val) => Number(val) >= 30 && Number(val) <= 600, {
      message: "Reading must be between 30 and 600 mg/dL",
    }),
  date: z.any().refine((val) => Boolean(val), {
    message: "Date is required",
  }),
  time: z.string().min(1, "Time is required (e.g., 07:30 AM)"),
  period: z.enum(["fasting", "morning", "noon", "evening", "night"], {
    message: "Please select a testing period",
  }),
  notes: z.string().optional(),
});

export type GlucoFormValues = z.infer<typeof glucoFormSchema>;

export interface GlucoRecord {
  id: string;
  glucoseValue: number;
  date: string; // YYYY-MM-DD
  time: string; // e.g., "07:30 AM"
  period: GlucoSlotType;
  notes?: string;
}

export const getGlucoseStatus = (value: number, period: GlucoSlotType) => {
  const isFasting = period === "fasting";
  if (value < 70) {
    return {
      label: "Low (Hypo)",
      badgeBg: "bg-red-100 dark:bg-red-950",
      textCol: "text-red-700 dark:text-red-300",
      dotCol: "bg-red-600",
    };
  }
  if ((isFasting && value <= 130) || (!isFasting && value <= 160)) {
    return {
      label: "In Target",
      badgeBg: "bg-emeraldTouch-100 dark:bg-emeraldTouch-950",
      textCol: "text-emeraldTouch-700 dark:text-emeraldTouch-100",
      dotCol: "bg-emeraldTouch-600",
    };
  }
  return {
    label: "High",
    badgeBg: "bg-amber-100 dark:bg-amber-950",
    textCol: "text-amber-700 dark:text-amber-300",
    dotCol: "bg-amber-500",
  };
};

export const INITIAL_DUMMY_GLUCO_DATA: GlucoRecord[] = [
  {
    id: "g-1",
    glucoseValue: 112,
    date: "2026-11-14",
    time: "07:15 AM",
    period: "fasting",
    notes: "8 hours fasting, feeling energetic",
  },
  {
    id: "g-2",
    glucoseValue: 138,
    date: "2026-11-14",
    time: "10:00 AM",
    period: "morning",
    notes: "2 hrs after oats breakfast",
  },
  {
    id: "g-3",
    glucoseValue: 154,
    date: "2026-11-14",
    time: "02:30 PM",
    period: "noon",
    notes: "Post-lunch reading",
  },
  {
    id: "g-4",
    glucoseValue: 172,
    date: "2026-11-13",
    time: "06:45 PM",
    period: "evening",
    notes: "Had evening tea and snacks",
  },
  {
    id: "g-5",
    glucoseValue: 126,
    date: "2026-11-13",
    time: "10:15 PM",
    period: "night",
    notes: "Before bedtime after Lantus 14U",
  },
  {
    id: "g-6",
    glucoseValue: 105,
    date: "2026-11-12",
    time: "07:00 AM",
    period: "fasting",
    notes: "Routine morning check",
  },
];