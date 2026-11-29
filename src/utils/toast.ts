export type ToastType = "success" | "error" | "warning" | "info";

export type ToastItem = {
  id: number;
  type: ToastType;
  title: string;
  message?: string;
  duration: number;
};

type Listener = (item: ToastItem | null) => void;

let listener: Listener | null = null;
let counter = 0;

export const subscribeToast = (fn: Listener) => {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
};

const show = (
  type: ToastType,
  title: string,
  message?: string,
  duration = 3000,
) => {
  listener?.({ id: ++counter, type, title, message, duration });
};

export const toast = {
  success: (title: string, message?: string) => show("success", title, message),
  error: (title: string, message?: string) =>
    show("error", title, message, 4000),
  warning: (title: string, message?: string) => show("warning", title, message),
  info: (title: string, message?: string) => show("info", title, message),
  hide: () => listener?.(null),
};