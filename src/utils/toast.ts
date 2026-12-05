import Toast from "react-native-toast-message";

type ToastOptions = {
  title?: string;
  description?: string;
  persistOnNavigation?: boolean;
};

let persistNextNavigation = false;

export const consumeToastPersistOnNavigation = () => {
  const shouldPersist = persistNextNavigation;
  persistNextNavigation = false;
  return shouldPersist;
};

export const appToast = {
  success: ({
    title = "Success",
    description = "",
    persistOnNavigation = false,
  }: ToastOptions = {}) => {
    persistNextNavigation = persistOnNavigation;
    Toast.show({
      type: "success",
      text1: title,
      text2: description,
      visibilityTime: 2500,
    });
  },

  warning: ({
    title = "Warning",
    description = "",
    persistOnNavigation = false,
  }: ToastOptions = {}) => {
    persistNextNavigation = persistOnNavigation;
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
    persistOnNavigation = false,
  }: ToastOptions = {}) => {
    persistNextNavigation = persistOnNavigation;
    Toast.show({
      type: "error",
      text1: title,
      text2: description,
      visibilityTime: 4000,
    });
  },

  info: ({
    title = "Information",
    description = "",
    persistOnNavigation = false,
  }: ToastOptions = {}) => {
    persistNextNavigation = persistOnNavigation;
    Toast.show({
      type: "info",
      text1: title,
      text2: description,
      visibilityTime: 3000,
    });
  },

  hide: () => {
    persistNextNavigation = false;
    Toast.hide();
  },
};
