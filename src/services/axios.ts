import axios, { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import Constants from "expo-constants";
import * as Device from "expo-device";
import { Platform } from "react-native";
import { safeStorage } from "./storage";

const DEFAULT_API_BASE_URL = "http://localhost:5001";

const getExpoDevServerHost = () => {
  const constants = Constants as typeof Constants & {
    manifest?: {
      debuggerHost?: string;
      hostUri?: string;
    };
    manifest2?: {
      extra?: {
        expoClient?: {
          hostUri?: string;
        };
      };
    };
  };

  const hostUri =
    Constants.expoConfig?.hostUri ??
    constants.manifest2?.extra?.expoClient?.hostUri ??
    constants.manifest?.hostUri ??
    constants.manifest?.debuggerHost;

  return hostUri?.split(":")[0];
};

const resolveApiBaseUrl = () => {
  const configuredUrl =
    process.env.EXPO_PUBLIC_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;
  const normalizedUrl = configuredUrl.replace(/\/+$/, "");

  if (!__DEV__ || Platform.OS === "web") {
    return normalizedUrl;
  }

  try {
    const url = new URL(normalizedUrl);
    const pointsToLocalhost =
      url.hostname === "localhost" || url.hostname === "127.0.0.1";

    if (!pointsToLocalhost) {
      return normalizedUrl;
    }

    if (Platform.OS === "android" && !Device.isDevice) {
      url.hostname = "10.0.2.2";
      return url.toString().replace(/\/+$/, "");
    }

    const devServerHost = getExpoDevServerHost();

    if (devServerHost) {
      url.hostname = devServerHost;
      return url.toString().replace(/\/+$/, "");
    }

    return normalizedUrl;
  } catch {
    return normalizedUrl;
  }
};

const withAuth = () => {
  const instance = axios.create({
    baseURL: resolveApiBaseUrl(),
    timeout: 210000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      try {
        const token = await safeStorage.getItem("auth_token");

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
      } catch (error) {
        return config;
      }
    },
  );

  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    async (error) => {
      const status = error?.response?.status ?? error?.status;

      if (status === 401) {
        await safeStorage.removeItem("auth_token");
        await safeStorage.removeItem("current_user");
      }

      if (error?.message === "Network Error") {
        throw new Error(
          `Network Error: cannot reach API at ${resolveApiBaseUrl()}. Check that the backend is running and your device is on the same network.`,
        );
      }

      // throw error?.response?.data ?? error; old and  workable
      // ====== new below ========
      // Preserve full error details while ensuring it's an Error instance
      console.log("❌ Axios error:", error);
      const serverMessage = error?.response?.data?.message || error?.message;
      const normalizedError = new Error(
        serverMessage || "An unknown error occurred",
      );

      // Attach response data to error instance so calling functions can read metadata
      (normalizedError as any).response = error.response;
      (normalizedError as any).status = status;

      return Promise.reject(normalizedError);
    },
  );

  return instance;
};

export const api = axios.create();

export const axiosClient = withAuth();
