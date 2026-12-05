export type ToastType = "success" | "warning" | "error" | "info";

export type ToastPayload = {
  id: number;
  type: ToastType;
  title: string;
  description: string;
  visibilityTime: number;
};

type ToastOptions = {
  title?: string;
  description?: string;
  persistOnNavigation?: boolean;
};

type ToastListener = (toast: ToastPayload | null) => void;

let persistNextNavigation = false;
let autoHideTimer: ReturnType<typeof setTimeout> | null = null;
let listener: ToastListener | null = null;
let lastToastKey = "";
let lastToastTime = 0;

export const registerToastListener = (fn: ToastListener | null) => {
  listener = fn;
};

const clearAutoHideTimer = () => {
  if (autoHideTimer) {
    clearTimeout(autoHideTimer);
    autoHideTimer = null;
  }
};

const showToast = (
  type: ToastType,
  title: string,
  description: string,
  visibilityTime: number,
  persistOnNavigation: boolean
) => {
  const now = Date.now();
  const key = `${type}:${title}:${description}`;

  // Ignore duplicate triggers within 400ms
  if (key === lastToastKey && now - lastToastTime < 400) {
    return;
  }
  lastToastKey = key;
  lastToastTime = now;

  persistNextNavigation = persistOnNavigation;
  clearAutoHideTimer();

  listener?.({
    id: now,
    type,
    title,
    description,
    visibilityTime,
  });

  autoHideTimer = setTimeout(() => {
    autoHideTimer = null;
    listener?.(null);
  }, visibilityTime);
};

export const consumeToastPersistOnNavigation = () => {
  const shouldPersist = persistNextNavigation;
  persistNextNavigation = false;
  return shouldPersist;
};

export const appToast = {
  success: ({
    title = "Success",
    description = "",
    persistOnNavigation = true,
  }: ToastOptions = {}) =>
    showToast("success", title, description, 2500, persistOnNavigation),

  warning: ({
    title = "Warning",
    description = "",
    persistOnNavigation = false,
  }: ToastOptions = {}) =>
    showToast("warning", title, description, 3000, persistOnNavigation),

  error: ({
    title = "Error",
    description = "Something went wrong!",
    persistOnNavigation = false,
  }: ToastOptions = {}) =>
    showToast("error", title, description, 4000, persistOnNavigation),

  info: ({
    title = "Information",
    description = "",
    persistOnNavigation = false,
  }: ToastOptions = {}) =>
    showToast("info", title, description, 3000, persistOnNavigation),

  hide: () => {
    persistNextNavigation = false;
    clearAutoHideTimer();
    listener?.(null);
  },
};