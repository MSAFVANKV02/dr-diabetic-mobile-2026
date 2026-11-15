import AsyncStorage from "@react-native-async-storage/async-storage";

const memoryStorage = new Map<string, string>();
let nativeStorageAvailable: boolean | null = null;

function markNativeStorageUnavailable(error: unknown) {
  nativeStorageAvailable = false;
  console.warn("[storage] Native AsyncStorage unavailable, using memory fallback:", error);
}

export const safeStorage = {
  async getItem(key: string) {
    if (nativeStorageAvailable === false) {
      return memoryStorage.get(key) ?? null;
    }

    try {
      const value = await AsyncStorage.getItem(key);
      nativeStorageAvailable = true;
      return value;
    } catch (error) {
      markNativeStorageUnavailable(error);
      return memoryStorage.get(key) ?? null;
    }
  },

  async setItem(key: string, value: string) {
    memoryStorage.set(key, value);

    if (nativeStorageAvailable === false) {
      return;
    }

    try {
      await AsyncStorage.setItem(key, value);
      nativeStorageAvailable = true;
    } catch (error) {
      markNativeStorageUnavailable(error);
    }
  },

  async removeItem(key: string) {
    memoryStorage.delete(key);

    if (nativeStorageAvailable === false) {
      return;
    }

    try {
      await AsyncStorage.removeItem(key);
      nativeStorageAvailable = true;
    } catch (error) {
      markNativeStorageUnavailable(error);
    }
  },
};
