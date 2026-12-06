// components/tabs/gluco-meter-page/GlucoMeterPage.tsx
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import { Alert, Platform, Pressable, ScrollView, Text, View } from "react-native";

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
  deleteGlucometerRecordAction,
  getAllGlucometerRecords,
  updateGlucometerRecordAction,
} from "@/actions/glucometer/glucometerAction";
import { IGlucometerRecord } from "@/types/glucometer/glucometer-records-types";
import { appToast } from "@/utils/toast";
import { ConfirmDialog } from "@/components/global/Dialogs/ConfirmDialog";

const GlucoMeterPage = () => {
  const todayDate = format(new Date(), "yyyy-MM-dd");
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Selected row when a user clicks a table row (null = show Today's main results)
  const [selectedRecord, setSelectedRecord] =
    useState<IGlucometerRecord | null>(null);

  // Modal & Edit state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editingRecord, setEditingRecord] = useState<IGlucometerRecord | null>(
    null,
  );
  // =============
  // ========= END POINT ALL RECORDS =========
  // =============
  const {
    data: fetchedData,
    isFetching,
    refetch,
  } = useQueryData(["fetch-gluco-records"], () => getAllGlucometerRecords());

  const { data: fetchedRecords } = (fetchedData ?? {}) as {
    data: IGlucometerRecord[];
    status: number;
    message: string;
  };

  const records = fetchedRecords ?? [];

  // ========================================
  // ==== MUTATE CREATE / UPDATE RECORDS =====
  // ========================================

  const { mutate } = useMutationData(
    ["create-gluco-meter"],
    ({ data }) => {
      if (isEdit && editingRecord) {
        return updateGlucometerRecordAction({ data, id: editingRecord._id });
      } else {
        return createNewGlucometerRecord({ data });
      }
    },
    [["fetch-gluco-records"]],
  );

  const { mutate: mutateDelete , isPending: isDeleting} = useMutationData(
    ["delete-gluco-meter"],
    (id: string) => deleteGlucometerRecordAction(id),
    [["fetch-gluco-records"]],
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

  const handleDeleteRecord = (id: string) => {
  setDeleteTargetId(id);
};
  // Delete Row with Confirmation
 const confirmDeleteRecord = () => {
  if (!deleteTargetId) return;

  if (selectedRecord?._id === deleteTargetId) {
    setSelectedRecord(null);
  }

  mutateDelete(deleteTargetId, {
    onSuccess: (res) => {
      if (res.status === 200 || res.status === 201) {
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        setDeleteTargetId(null);
        refetch();
      }
    },
    onError: () => {
      setDeleteTargetId(null);
    },
  });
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

      <ConfirmDialog
        visible={!!deleteTargetId}
        variant="danger"
        title="Delete Reading"
        description="Are you sure you want to remove this glucometer reading? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isLoading={isDeleting}
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={confirmDeleteRecord}
      />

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
