import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

export const tokenStorage = {
  async getItem(key: string): Promise<string | null> {
    if (Platform.OS === "web") {
      return typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
    }
    return await SecureStore.getItemAsync(key);
  },

  async setItem(key: string, value: string): Promise<void> {
    if (Platform.OS === "web") {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, value);
      }
      return;
    }
    await SecureStore.setItemAsync(key, value);
  },

  async deleteItem(key: string): Promise<void> {
    if (Platform.OS === "web") {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(key);
      }
      return;
    }
    await SecureStore.deleteItemAsync(key);
  },
};
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const memoryStorage = new Map<string, string>();
// let nativeStorageAvailable: boolean | null = null;

// function markNativeStorageUnavailable(error: unknown) {
//   nativeStorageAvailable = false;
//   console.warn("[storage] Native AsyncStorage unavailable, using memory fallback:", error);
// }

// export const safeStorage = {
//   async getItem(key: string) {
//     if (nativeStorageAvailable === false) {
//       return memoryStorage.get(key) ?? null;
//     }

//     try {
//       const value = await AsyncStorage.getItem(key);
//       nativeStorageAvailable = true;
//       return value;
//     } catch (error) {
//       markNativeStorageUnavailable(error);
//       return memoryStorage.get(key) ?? null;
//     }
//   },

//   async setItem(key: string, value: string) {
//     memoryStorage.set(key, value);

//     if (nativeStorageAvailable === false) {
//       return;
//     }

//     try {
//       await AsyncStorage.setItem(key, value);
//       nativeStorageAvailable = true;
//     } catch (error) {
//       markNativeStorageUnavailable(error);
//     }
//   },

//   async removeItem(key: string) {
//     memoryStorage.delete(key);

//     if (nativeStorageAvailable === false) {
//       return;
//     }

//     try {
//       await AsyncStorage.removeItem(key);
//       nativeStorageAvailable = true;
//     } catch (error) {
//       markNativeStorageUnavailable(error);
//     }
//   },
// };
