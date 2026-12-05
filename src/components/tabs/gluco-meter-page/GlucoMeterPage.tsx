// components/tabs/gluco-meter-page/GlucoMeterPage.tsx
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";

import { GlucoActiveSummaryCard } from "./GlucoActiveSummaryCard";

import { GlucoFormValuesType } from "@/schema/glucometer-schema";
import { GlucoEntryModalForm } from "./create/GlucoEntryModalForm";
import { GlucoMeterHeader } from "./GlucoMeterHeader";
import { GlucoHistoryTable } from "./list-section/GlucoHistoryTable";
import {
  useMutationData,
  useQueryData,
} from "@/hooks/react-query/useQueryHooks";
import {
  createNewGlucometerRecord,
  getAllGlucometerRecords,
} from "@/actions/glucometer/glucometerAction";
import { IGlucometerRecord } from "@/types/glucometer/glucometer-records-types";
import { appToast } from "@/utils/toast";

const GlucoMeterPage = () => {
  const todayDate = format(new Date(), "yyyy-MM-dd");

  // =============
  // ========= END POINT ALL RECORDS =========
  // =============
  const {
    data: fetchedData,
    isFetching,
    refetch,
  } = useQueryData(["etch-gluco-records"], () => getAllGlucometerRecords());

  const { data: fetchedRecords } = (fetchedData ?? {}) as {
    data: IGlucometerRecord[];
    status: number;
    message: string;
  };

  const records = fetchedRecords ?? [];

  const { mutate } = useMutationData(["create-gluco-meter"], ({ data }) =>
    createNewGlucometerRecord({ data }),
  );

  // Selected row when a user clicks a table row (null = show Today's main results)
  const [selectedRecord, setSelectedRecord] =
    useState<IGlucometerRecord | null>(null);

  // Modal & Edit state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editingRecord, setEditingRecord] = useState<IGlucometerRecord | null>(
    null,
  );

  // Determine which date's logs are shown in the top summary card
  const activeDate = selectedRecord
    ? selectedRecord.inputValues.date
    : todayDate;

  const activeDayRecords = useMemo(
    () => records.filter((item) => item.inputValues.date === activeDate),
    [records, activeDate],
  );

  // Open Create Modal
  const handleOpenCreate = () => {
    setIsEdit(false);
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal with pre-populated row data
  const handleOpenEdit = (record: IGlucometerRecord) => {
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
            if (selectedRecord?._id === id) {
              setSelectedRecord(null);
            }
            refetch();
          },
        },
      ],
    );
  };

  // Click Row -> Update top summary card
  const handleSelectRow = (record: IGlucometerRecord) => {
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
    mutate(
      { data: values },
      {
        onSuccess: (res) => {
          if (res.status === 200 || res.status === 201) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setIsModalOpen(false);
            setEditingRecord(null);
            setIsEdit(false);
            refetch();
          }
        },
      },
    );
  };

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-950">
    
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-28"
        showsVerticalScrollIndicator={false}
         keyboardShouldPersistTaps="handled"
      >
          {/* <Pressable
      className="h-14 py-4"
        onPress={() =>
          appToast.success({ title: "Test", description: "Hello" })
        }
      >
        <Text>Test toast</Text>
      </Pressable> */}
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
            selectedRowId={selectedRecord?._id ?? null}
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
