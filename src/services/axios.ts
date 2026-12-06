import axios, {
  AxiosHeaders,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import Constants from "expo-constants";
import * as Device from "expo-device";
import { Platform } from "react-native";
import { tokenStorage } from "./storage"; // Updated to match your exported tokenStorage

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

export const resolveApiBaseUrl = () => {
  const configuredUrl =
    process.env.EXPO_PUBLIC_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;
  const normalizedUrl = configuredUrl.replace(/\/+$/, "");

  if (!__DEV__) {
    return normalizedUrl;
  }

  try {
    const url = new URL(normalizedUrl);
    const pointsToLocalhost =
      url.hostname === "localhost" || url.hostname === "127.0.0.1";

    if (!pointsToLocalhost) {
      return normalizedUrl;
    }

    if (Platform.OS === "web") {
      if (typeof window !== "undefined" && window.location?.hostname) {
        url.hostname = window.location.hostname;
        return url.toString().replace(/\/+$/, "");
      }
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
  const baseURL = resolveApiBaseUrl();

  const instance = axios.create({
    baseURL,
    withCredentials: true,
    timeout: 210000,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      try {
        const token = await tokenStorage.getItem("auth_token");
        const headers = AxiosHeaders.from(config.headers);

        if (token) {
          headers.set("Authorization", `Bearer ${token}`);
        }

        // Let the browser/runtime set multipart boundary automatically for FormData uploads
        if (
          typeof FormData !== "undefined" &&
          config.data instanceof FormData
        ) {
          headers.delete("Content-Type");
        }

        config.headers = headers;
        return config;
      } catch {
        return config;
      }
    },
  );

  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error) => {
      const status = error?.response?.status ?? error?.status;
      const responseData = error?.response?.data;

      if (status === 401) {
        await tokenStorage.deleteItem("auth_token");
        await tokenStorage.deleteItem("current_user");
      }

      if (
        !error?.response &&
        (error?.message === "Network Error" || error?.code === "ERR_NETWORK")
      ) {
        return Promise.reject(
          new Error(
            `Network Error: cannot reach API at ${baseURL}. Check that the backend is running and CORS/network settings allow connections.`,
          ),
        );
      }

      const serverMessage =
        typeof responseData === "string"
          ? responseData
          : responseData?.message ||
            responseData?.error?.message ||
            responseData?.error ||
            error?.message;

      const normalizedError = new Error(
        typeof serverMessage === "string"
          ? serverMessage
          : "An unknown error occurred",
      );

      (normalizedError as any).response = error.response;
      (normalizedError as any).status = status;

      if (__DEV__) {
        console.log("❌ API Error Status:", status);
        console.log("❌ API Error Data:", responseData);
        console.log("❌ API Error Message:", normalizedError.message);
      }

      return Promise.reject(normalizedError);
    },
  );

  return instance;
};

export const api = axios.create({
  baseURL: resolveApiBaseUrl(),
});

export const axiosClient = withAuth();