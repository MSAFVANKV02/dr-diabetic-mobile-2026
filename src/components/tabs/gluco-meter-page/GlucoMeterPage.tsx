// components/tabs/gluco-meter-page/GlucoMeterPage.tsx
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import { Alert, ScrollView, View } from "react-native";

import { GlucoActiveSummaryCard } from "./GlucoActiveSummaryCard";

import {
  GlucoFormValuesType,
  GlucoRecord,
  INITIAL_DUMMY_GLUCO_DATA,
} from "@/schema/glucometer-schema";
import { GlucoEntryModalForm } from "./create/GlucoEntryModalForm";
import { GlucoMeterHeader } from "./GlucoMeterHeader";
import { GlucoHistoryTable } from "./list-section/GlucoHistoryTable";

const GlucoMeterPage = () => {
  // Default "Today" matches the latest date in dummy data (2026-11-14)
  const todayDate = "2026-11-14";

  const [records, setRecords] = useState<GlucoRecord[]>(
    INITIAL_DUMMY_GLUCO_DATA,
  );

  // Selected row when a user clicks a table row (null = show Today's main results)
  const [selectedRecord, setSelectedRecord] = useState<GlucoRecord | null>(
    null,
  );

  // Modal & Edit state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editingRecord, setEditingRecord] = useState<GlucoRecord | null>(null);

  // Determine which date's logs are shown in the top summary card
  const activeDate = selectedRecord ? selectedRecord.date : todayDate;

  const activeDayRecords = useMemo(
    () => records.filter((item) => item.date === activeDate),
    [records, activeDate],
  );

  // Open Create Modal
  const handleOpenCreate = () => {
    setIsEdit(false);
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal with pre-populated row data
  const handleOpenEdit = (record: GlucoRecord) => {
    setIsEdit(true);
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  // Delete Row with Confirmation
  const handleDeleteRecord = (id: string) => {
    Alert.alert(
      "Delete Reading",
      "Are you sure you want to remove this glucometer reading?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            setRecords((prev) => prev.filter((item) => item.id !== id));
            if (selectedRecord?.id === id) {
              setSelectedRecord(null);
            }
          },
        },
      ],
    );
  };

  // Click Row -> Update top summary card
  const handleSelectRow = (record: GlucoRecord) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedRecord(record);
  };

  // Reset -> Return top summary card back to Today's results
  const handleResetToToday = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedRecord(null);
  };

  // Handle Create / Update Submit from CommonForm
  const handleFormSubmit = (values: GlucoFormValuesType) => {
    const formattedDate = values.date
      ? values.date instanceof Date
        ? format(values.date, "yyyy-MM-dd")
        : String(values.date)
      : todayDate;

    const parsedGlucose =
      values.glucoseValue && !isNaN(Number(values.glucoseValue))
        ? Number(values.glucoseValue)
        : 110;

    const timeStr =
      values.time && values.time.trim().length > 0
        ? values.time
        : format(new Date(), "hh:mm a");

    const periodVal = (values.period as any) || "fasting";

    if (isEdit && editingRecord) {
      const updatedItem: GlucoRecord = {
        ...editingRecord,
        glucoseValue: parsedGlucose,
        date: formattedDate,
        time: timeStr,
        period: periodVal,
        notes: values.notes || "",
      };

      setRecords((prev) =>
        prev.map((item) => (item.id === editingRecord.id ? updatedItem : item)),
      );

      // Keep top card synced if the edited record was currently selected
      if (selectedRecord?.id === editingRecord.id) {
        setSelectedRecord(updatedItem);
      }
    } else {
      const newItem: GlucoRecord = {
        id: `g-${Date.now()}`,
        glucoseValue: parsedGlucose,
        date: formattedDate,
        time: timeStr,
        period: periodVal,
        notes: values.notes || "",
      };

      setRecords((prev) => [newItem, ...prev]);
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsModalOpen(false);
    setEditingRecord(null);
    setIsEdit(false);
  };

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-950">
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-28"
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Reusable Header */}
        <GlucoMeterHeader
          onAddNew={handleOpenCreate}
          totalCount={records.length}
        />

        {/* 2. Main Body Container */}
        <View className="px-4 -mt-4 gap-5">
          {/* Today's / Clicked Row Active Summary Card */}
          <GlucoActiveSummaryCard
            activeDate={activeDate}
            todayDate={todayDate}
            selectedRecord={selectedRecord}
            dayRecords={activeDayRecords}
            onResetToToday={handleResetToToday}
            onEditRecord={handleOpenEdit}
          />

          {/* All Results Responsive Table */}
          <GlucoHistoryTable
            records={records}
            selectedRowId={selectedRecord?.id ?? null}
            onSelectRow={handleSelectRow}
            onResetSelection={handleResetToToday}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteRecord}
          />
        </View>
      </ScrollView>

      {/* 3. Create / Edit Modal powered by CommonForm + Zod */}
      <GlucoEntryModalForm
        visible={isModalOpen}
        isEdit={isEdit}
        initialData={editingRecord}
        onClose={() => setIsModalOpen(false)}
        onSubmitForm={handleFormSubmit}
      />
    </View>
  );
};

export default GlucoMeterPage;
