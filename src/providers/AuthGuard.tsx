import { usePathname, useRouter, useSegments } from "expo-router";
import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "./redux/hook";
import { clearAuthError, getCurrentUerAction } from "./redux/slices/authSlice";

export default function AuthGuard() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const segments = useSegments();
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  const { isAuthenticated, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  // Check saved token when app opens
  useEffect(() => {
    if (!isInitialized) {
      dispatch(getCurrentUerAction());
    }
  }, [dispatch, isInitialized]);

  // Clear shared auth errors when navigating between pages
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      dispatch(clearAuthError());
    }
  }, [dispatch, pathname]);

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
