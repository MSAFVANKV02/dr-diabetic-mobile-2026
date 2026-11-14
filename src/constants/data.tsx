// Temporary fallback until AuthContext is implemented
// import { useAuth } from "@/context/AuthContext";
const useAuth = () => ({ user: { _id: "1", role: "ADMIN" } });
import icons from "./icons";
import images from "./images";
import { Href } from "expo-router";

export const cards = [
  {
    title: "Card 1",
    location: "Location 1",
    price: "$100",
    rating: 4.8,
    category: "house",
    image: images.newYork,
  },
  {
    title: "Card 2",
    location: "Location 2",
    price: "$200",
    rating: 3,
    category: "house",
    image: images.japan,
  },
  {
    title: "Card 3",
    location: "Location 3",
    price: "$300",
    rating: 2,
    category: "flat",
    image: images.newYork,
  },
  {
    title: "Card 4",
    location: "Location 4",
    price: "$400",
    rating: 5,
    category: "villa",
    image: images.japan,
  },
];

export const featuredCards = [
  {
    title: "Featured 1",
    location: "Location 1",
    price: "$100",
    rating: 4.8,
    image: images.newYork,
    category: "house",
  },
  {
    title: "Featured 2",
    location: "Location 2",
    price: "$200",
    rating: 3,
    image: images.japan,
    category: "flat",
  },
];

export const categories = [
  { title: "All", category: "All" },
  { title: "Houses", category: "House" },
  { title: "Condos", category: "Condos" },
  { title: "Duplexes", category: "Duplexes" },
  { title: "Studios", category: "Studios" },
  { title: "Villas", category: "Villa" },
  { title: "Apartments", category: "Apartments" },
  { title: "Townhomes", category: "Townhomes" },
  { title: "Others", category: "Others" },
];

// export const settings = [
//   {
//     title: "Branches",
//     icon: icons.people,
//     redirect: "/branch/view-branch",
//   },
//   {
//     title: "Payments",
//     icon: icons.wallet,
//     redirect: "/parts/view-part",
//   },
//   {
//     title: "Profile",
//     icon: icons.person,
//     redirect: "/parts/view-part",
//   },
//   {
//     title: "Notifications",
//     icon: icons.bell,
//     redirect: "/notifications/notifications",
//   },
//   {
//     title: "Security",
//     icon: icons.shield,
//     redirect: "/parts/view-part",
//   },
//   {
//     title: "Parts",
//     icon: icons.laundry,
//     redirect: "/parts/view-part",
//   },
//   {
//     title: "Help Center",
//     icon: icons.info,
//     redirect: "/parts/view-part",
//   },
//   {
//     title: "View Users",
//     icon: icons.people,
//     redirect: "/users/view-users",
//   },
// ];

type SettingsProps = {
  title: string;
  icon: any;
  redirect: Href;
  access?: string[];
};

export const ProfileSettingsList = () => {
  const { user } = useAuth();
  const userRole = user?.role;

  const settings: SettingsProps[] = [
    // 1. Personal & Immediate Utility
    {
      title: "My Profile",
      icon: icons.person,
      redirect: `/(root)/(stack)/users/${user?._id}`,
    },
    {
      title: "Notifications",
      icon: icons.bell,
      redirect: "/notifications/notifications",
      access: ["ADMIN", "SUPER_ADMIN", "STAFF"],
    },

    // 2. Daily Operations & Metrics
    {
      title: "Overview",
      icon: icons.people,
      redirect: "/users/overview",
      access: ["ADMIN", "SUPER_ADMIN"],
    },
    {
      title: "Attendance",
      icon: icons.people,
      redirect: "/attendance/attendance",
      access: ["ADMIN", "SUPER_ADMIN"],
    },

    // 3. User & Resource Management
    {
      title: "View Users",
      icon: icons.people,
      redirect: "/users/view-users",
      access: ["ADMIN", "SUPER_ADMIN"],
    },
    {
      title: "Parts",
      icon: icons.part,
      redirect: "/parts/view-part",
      access: ["ADMIN", "SUPER_ADMIN"],
    },

    // 4. Multi-branch & Platform Administration
    {
      title: "Branches",
      icon: icons.people,
      redirect: "/branch/view-branch",
      access: ["SUPER_ADMIN"],
    },
    {
      title: "Settings",
      icon: icons.settings,
      redirect: "/settings/settings",
      access: ["ADMIN", "SUPER_ADMIN"],
    },
  ];

  // Store the returned array from .filter()
  const filteredSettings = settings.filter((s) => {
    // If no access array is defined, allow everyone to see it
    if (!s.access) return true;

    // Otherwise check if user's role is in the access array
    return userRole ? s.access.includes(userRole) : false;
  });

  return { settings: filteredSettings };
};
export const facilities = [
  {
    title: "Laundry",
    icon: icons.laundry,
  },
  {
    title: "Car Parking",
    icon: icons.carPark,
  },
  {
    title: "Sports Center",
    icon: icons.run,
  },
  {
    title: "Cutlery",
    icon: icons.cutlery,
  },
  {
    title: "Gym",
    icon: icons.dumbell,
  },
  {
    title: "Swimming pool",
    icon: icons.swim,
  },
  {
    title: "Wifi",
    icon: icons.wifi,
  },
  {
    title: "Pet Center",
    icon: icons.dog,
  },
];

export const gallery = [
  {
    id: 1,
    image: images.newYork,
  },
  {
    id: 2,
    image: images.japan,
  },
  {
    id: 3,
    image: images.newYork,
  },
  {
    id: 4,
    image: images.japan,
  },
  {
    id: 5,
    image: images.newYork,
  },
  {
    id: 6,
    image: images.japan,
  },
];
