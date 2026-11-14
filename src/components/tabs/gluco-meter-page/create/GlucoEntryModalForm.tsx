import CommonForm, {
    FormSectionList,
} from "@/components/global/forms/CommonForm";
import {
    GLUCO_SLOTS,
    GlucoFormValues,
    GlucoRecord,
    glucoFormSchema,
} from "@/schema/glucometer-schema";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { Activity } from "lucide-react-native";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";

interface GlucoEntryModalFormProps {
  visible: boolean;
  isEdit: boolean;
  initialData: GlucoRecord | null;
  onClose: () => void;
  onSubmitForm: (data: GlucoFormValues) => void;
}

export const GlucoEntryModalForm: React.FC<GlucoEntryModalFormProps> = ({
  visible,
  isEdit,
  initialData,
  onClose,
  onSubmitForm,
}) => {
  const form = useForm<GlucoFormValues>({
    resolver: zodResolver(glucoFormSchema) as any,
    defaultValues: {
      glucoseValue: "",
      date: format(new Date(), "yyyy-MM-dd"),
      time: format(new Date(), "hh:mm a"),
      period: "fasting",
      notes: "",
    },
  });

  // Populate form when editing or reset when creating new
  useEffect(() => {
    if (visible) {
      if (isEdit && initialData) {
        form.reset({
          glucoseValue: String(initialData.glucoseValue),
          date: initialData.date,
          time: initialData.time,
          period: initialData.period,
          notes: initialData.notes || "",
        });
      } else {
        form.reset({
          glucoseValue: "",
          date: format(new Date(), "yyyy-MM-dd"),
          time: format(new Date(), "hh:mm a"),
          period: "fasting",
          notes: "",
        });
      }
    }
  }, [visible, isEdit, initialData, form]);

  const formFields: FormSectionList<GlucoFormValues> = [
    {
      name: "glucoEntrySection",
      sectionName: "GlucoEntry",
      heading: isEdit ? "Update Glucose Reading" : "Add New Glucose Reading",
      subHeading:
        "Enter your glucometer value, test date, time, and meal period.",
      icon: Activity,
      fields: [
        {
          name: "glucoseValue",
          title: "Glucose Level (mg/dL)",
          type: "number",
          placeholder: "e.g. 118",
          required: true,
        },
        {
          name: "period",
          title: "Testing Slot / Period",
          type: "select",
          placeholder: "Select period (Fasting, Morning, Noon...)",
          required: true,
          options: [...GLUCO_SLOTS],
        },
        {
          name: "date",
          title: "Test Date",
          type: "date",
          placeholder: "YYYY-MM-DD",
          required: true,
        },
        {
          name: "time",
          title: "Test Time",
          type: "time",
          placeholder: "e.g. 07:30 AM",
          required: true,
        },
        {
          name: "notes",
          title: "Clinical / Meal Notes (Optional)",
          type: "textarea",
          placeholder: "e.g. Tested 2 hours after breakfast",
          required: false,
        },
      ],
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white dark:bg-slate-900 rounded-t-3xl max-h-[90%] px-5 pt-4 pb-8">
          {/* Modal Top Bar */}
          <View className="flex-row justify-between items-center pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
            <View className="flex-row items-center gap-2">
              <View className="w-2.5 h-2.5 rounded-full bg-primary" />
              <Text className="text-base font-bold text-slate-900 dark:text-white">
                {isEdit
                  ? "Edit Glucometer Result"
                  : "Log New Glucometer Result"}
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center"
            >
              <Ionicons name="close" size={18} color="#64748B" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <CommonForm<GlucoFormValues>
              form={form}
              formFields={formFields}
              handleSubmit={(values) => {
                onSubmitForm(values);
              }}
              ButtonLabel={isEdit ? "Update Result" : "Save Reading"}
              cancelLabel="Reset"
              showCancelButton={true}
              showBackButton={true}
              backButtonLabel="Close"
              handleBackButtonAction={onClose}
              submitButtonClassName="bg-primary"
              containerClassName="min-h-0"
              className="border-slate-200 dark:border-slate-800 p-4"
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
