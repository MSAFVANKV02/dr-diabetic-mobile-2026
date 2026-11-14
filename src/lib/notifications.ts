// import * as Device from "expo-device";
// import * as Notifications from "expo-notifications";
// import Constants from "expo-constants";
// import { Platform } from "react-native";
// import firebase from "@react-native-firebase/app";

// console.log(firebase.apps.length,'firebase');

// export async function registerForPushNotifications() {
//   // registerNNP
//   console.log("Is Device:", Device.isDevice);

//   if (!Device.isDevice) {
//     console.log("❌ Not a physical device");
//     return null;
//   }

//   if (Platform.OS === "android") {
//     await Notifications.setNotificationChannelAsync("default", {
//       name: "default",
//       importance: Notifications.AndroidImportance.MAX,
//     });
//   }

//   const { status: existingStatus } = await Notifications.getPermissionsAsync();

//   console.log("Existing Status:", existingStatus);

//   let finalStatus = existingStatus;

//   if (existingStatus !== "granted") {
//     const { status } = await Notifications.requestPermissionsAsync();

//     finalStatus = status;
//   }

//   console.log("Final Status:", finalStatus);

//   if (finalStatus !== "granted") {
//     console.log("❌ Permission denied");
//     return null;
//   }
//   console.log(Constants.executionEnvironment, "executionEnvironment");
//   const projectId =
//     Constants.expoConfig?.extra?.eas?.projectId ??
//     Constants.easConfig?.projectId;

//   console.log("Project ID:", projectId);

//   try {
//     const token = await Notifications.getExpoPushTokenAsync({
//       projectId,
//     });

//     console.log("Expo Token:", token.data);
//     return token.data;
//   } catch (error) {
//     console.error("Error getting push token:", error);
//     return null;
//   }

//   // return token.data;
// }
