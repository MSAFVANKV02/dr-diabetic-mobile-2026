
import Toast from "react-native-toast-message";

type ToastOptions = {
  title?: string;
  description?: string;
};

export const appToast = {
  success: ({ title = "Success", description = "" }: ToastOptions = {}) => {
    Toast.show({
      type: "success",
      text1: title,
      text2: description,
      visibilityTime: 2500,
    });
  },

  warning: ({ title = "Warning", description = "" }: ToastOptions = {}) => {
    Toast.show({
      type: "warning",
      text1: title,
      text2: description,
      visibilityTime: 3000,
    });
  },

  error: ({
    title = "Error",
    description = "Something went wrong!",
  }: ToastOptions = {}) => {
    Toast.show({
      type: "error",
      text1: title,
      text2: description,
      visibilityTime: 4000,
    });
  },

  info: ({ title = "Information", description = "" }: ToastOptions = {}) => {
    Toast.show({
      type: "info",
      text1: title,
      text2: description,
      visibilityTime: 3000,
    });
  },

  hide: () => Toast.hide(),
};
