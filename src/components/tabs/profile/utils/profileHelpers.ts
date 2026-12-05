import { IUserType } from "@/providers/redux/slices/authSlice";

export type ProfileInfoIconKey =
  | "user"
  | "mail"
  | "phone"
  | "calendar"
  | "shield";

export interface ProfileInfoItem {
  id: string;
  label: string;
  value: string;
  icon: ProfileInfoIconKey;
}

export interface AccountStatusMeta {
  label: string;
  badgeClass: string;
  dotClass: string;
  textClass: string;
}

export const getUserInitials = (fullName?: string): string => {
  const cleaned = fullName?.trim();
  if (!cleaned) return "U";

  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const formatRoleLabel = (role?: string): string => {
  const cleaned = role?.trim();
  if (!cleaned) return "Patient";

  return cleaned
    .toLowerCase()
    .split(/[\s_-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const formatAgeDisplay = (age?: number): string => {
  if (typeof age !== "number" || Number.isNaN(age) || age <= 0) {
    return "Not set";
  }

  return `${age} yrs`;
};

export const formatUserField = (
  value?: string | null,
  fallback = "Not provided",
): string => {
  const cleaned = value?.trim();
  return cleaned || fallback;
};

export const getAccountStatusMeta = (
  isActive?: boolean,
): AccountStatusMeta => {
  if (isActive === false) {
    return {
      label: "Inactive",
      badgeClass: "bg-amber-100 dark:bg-amber-950",
      dotClass: "bg-amber-500",
      textClass: "text-amber-700 dark:text-amber-300",
    };
  }

  return {
    label: "Active",
    badgeClass: "bg-emeraldTouch-100 dark:bg-emeraldTouch-950",
    dotClass: "bg-emeraldTouch-600",
    textClass: "text-emeraldTouch-700 dark:text-emeraldTouch-100",
  };
};

export const buildPersonalInfoItems = (
  user: IUserType | null,
): ProfileInfoItem[] => [
  {
    id: "fullName",
    label: "Full Name",
    value: formatUserField(user?.fullName, "Guest User"),
    icon: "user",
  },
  {
    id: "email",
    label: "Email Address",
    value: formatUserField(user?.email),
    icon: "mail",
  },
  {
    id: "phone",
    label: "Mobile Number",
    value: formatUserField(user?.phone),
    icon: "phone",
  },
  {
    id: "age",
    label: "Age",
    value: formatAgeDisplay(user?.age),
    icon: "calendar",
  },
  {
    id: "role",
    label: "Account Role",
    value: formatRoleLabel(user?.role),
    icon: "shield",
  },
];
