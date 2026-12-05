import { GlucoFormValuesType } from "@/schema/glucometer-schema";
import { axiosClient } from "@/services/axios";

export const getAllGlucometerRecords = async () => {
  try {
    const response = await axiosClient.get("/api/glucose/records");

    if (response.status === 200) {
      return {
        data: response.data.data,
        status: response.status || 200,
        message: "",
      };
    }
  } catch (error: any) {
    throw error;
  }
};

export const createNewGlucometerRecord = async ({
  data,
}: {
  data: GlucoFormValuesType;
}) => {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    // send the fields flat, not wrapped in { data }
    const response = await axiosClient.post("/api/glucose/create", {
      ...data,
      timeZone,
    });

    if (response.status === 200 || response.status === 201) {
      return {
        data: response.data.data,
        status: response.status,
        message: response.data.message || "",
      };
    }
  } catch (error: any) {
    // the interceptor keeps the full response on the error, so you can see which fields failed
    console.log("create error details:", error?.response?.data);
    throw error;
  }
};
