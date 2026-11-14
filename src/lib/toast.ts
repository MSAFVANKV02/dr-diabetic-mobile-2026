import { Alert, Platform } from 'react-native';

type ToastOptions = {
  title?: string;
  description?: string;
};

// Simple reusable appToast utility using native Alert or console logs
export const appToast = {
  success: ({ title = 'Success', description = '' }: ToastOptions) => {
    if (Platform.OS === 'web') {
      alert(`${title}: ${description}`);
    } else {
      Alert.alert(title, description);
    }
  },
  warning: ({ title = 'Warning', description = '' }: ToastOptions) => {
    if (Platform.OS === 'web') {
      alert(`${title}: ${description}`);
    } else {
      Alert.alert(title, description);
    }
  },
  error: ({ title = 'Error', description = 'Something Went Wrong!' }: ToastOptions) => {
    if (Platform.OS === 'web') {
      alert(`${title}: ${description}`);
    } else {
      Alert.alert(title, description);
    }
  },
};
