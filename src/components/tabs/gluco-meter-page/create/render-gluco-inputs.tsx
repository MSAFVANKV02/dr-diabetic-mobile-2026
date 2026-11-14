import { FormSectionList } from "@/components/global/forms/CommonForm";
import { GlucoFormValuesType } from "@/schema/glucometer-schema";
import {
    CalendarDays,
    ClipboardList,
    Clock3,
    Droplet,
} from "lucide-react-native";
import { UseFormReturn } from "react-hook-form";
import TestingSlots from "./TestingSlots";

export const glucoReadingFormFields = (
  _form: UseFormReturn<GlucoFormValuesType>,
): FormSectionList<GlucoFormValuesType> => [
  {
    name: "glucoseValue",
    sectionName: "glucose_value",
    heading: "Glucose Reading",
    subHeading: "Enter your blood glucose measurement and test details.",

    fields: [
      {
        title: "Glucose Level (mg/dL)",
        name: "glucoseValue",
        type: "number",
        placeholder: "e.g. 118",
        required: true,
        icon: <Droplet size={16} color="#0D9488" />,
      },
      {
        title: "Testing Slot / Period",
        name: "period",
        type: "custom",
        placeholder: "Select testing period",
        required: true,
        render: () => <TestingSlots form={_form} />,
      },
      {
        title: "Test Date (YYYY-MM-DD)",
        name: "date",
        type: "text",
        placeholder: "YYYY-MM-DD (e.g. 2026-11-14)",
        required: true,
        icon: <CalendarDays size={16} color="#0D9488" />,
      },
      {
        title: "Test Time",
        name: "time",
        type: "text",
        placeholder: "hh:mm AM/PM (e.g. 07:30 AM)",
        required: true,
        icon: <Clock3 size={16} color="#0D9488" />,
      },
      {
        title: "Clinical / Meal Notes (Optional)",
        name: "notes",
        type: "textarea",
        placeholder: "e.g. Tested 2 hours after breakfast",
        icon: <ClipboardList size={16} color="#0D9488" />,
      },
    ],
    className: "gap-4  border-none",
  },
];
