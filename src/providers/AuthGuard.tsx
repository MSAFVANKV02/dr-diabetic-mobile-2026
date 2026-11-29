import { useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./redux/hook";
import { getCurrentIUserType } from "./redux/slices/authSlice";

export default function AuthGuard() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const segments = useSegments();

  const { isAuthenticated, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  // Check saved token when app opens
  useEffect(() => {
    if (!isInitialized) {
      dispatch(getCurrentIUserType());
    }
  }, [dispatch, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;

    const inAuthGroup = segments.includes("(auth)");

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(root)/(auth)/login");
    }

    if (isAuthenticated && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, isInitialized, segments]);

  return null;
}
