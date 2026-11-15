import { axiosClient } from "@/services/axios";

export const updateUserCurrentBranch = async ({
  newBranch,
}: {
  newBranch: string;
}) => {
  try {
    const response = await axiosClient.post("/api/glucose/create");

    if (response.status === 200) {
      return {
        data: response.data.data.currentBranch,
        status: response.status || 200,
        message: "",
      };
    }
  } catch (error: any) {
    throw error;
  }
};
