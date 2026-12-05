import { axiosClient } from "@/services/axios";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import * as SecureStore from "expo-secure-store";

// ================= TYPES =================

export interface IUserType {
  _id: string;
  fullName: string;
  email?: string;
  phone: string;
  age?: number;
  role: string;
  isActive: boolean;
  branchId?: string;
}

interface AuthState {
  IUserType: IUserType | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
}

interface LoginPayload {
  emailOrPhone: string;
  password: string;
}

interface RegisterPayload {
  fullname: string;
  email: string;
  password: string;
  mobileNumber: string;
  age: number;
}

interface AuthResponse {
  IUserType: IUserType;
  token?: string;
}

// ================= INITIAL STATE =================

const initialState: AuthState = {
  IUserType: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,
};

// ================= REGISTER =================

export const registerUserAction = createAsyncThunk<
  IUserType,
  RegisterPayload,
  { rejectValue: string }
>("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post("/api/auth/user/register", payload);

    return response.data.data as IUserType;
  } catch (error: any) {
    const data = error?.response?.data;

    // validateFields may return strings or objects, so handle both
    const firstError = Array.isArray(data?.errors) ? data.errors[0] : undefined;
    const validationMessage =
      typeof firstError === "string" ? firstError : firstError?.message;

    return rejectWithValue(
      validationMessage ||
        data?.message ||
        (error?.request
          ? "Cannot reach the server. Check your connection."
          : "Registration failed"),
    );
  }
});

// ================= LOGIN =================

export const loginUserAction = createAsyncThunk<
  AuthResponse,
  LoginPayload,
  { rejectValue: string }
>("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post("/api/auth/user/login", payload);

    // Adjust these based on your actual login API response
    const data = response.data.data;

    const token = data.token || data.accessToken;
    const IUserType = data.IUserType || data;

    if (token) {
      await SecureStore.setItemAsync("auth_token", token);
    }

    return {
      IUserType,
      token,
    };
  } catch (error: any) {
    const data = error?.response?.data;

    // validateFields may return strings or objects, so handle both
    const firstError = Array.isArray(data?.errors) ? data.errors[0] : undefined;
    const validationMessage =
      typeof firstError === "string" ? firstError : firstError?.message;

    return rejectWithValue(
      validationMessage ||
        data?.message ||
        (error?.request
          ? "Cannot reach the server. Check your connection."
          : "Registration failed"),
    );
  }
});

// ================= CURRENT IUserType =================

export const getCurrentUerAction = createAsyncThunk<
  IUserType,
  void,
  { rejectValue: string }
>("auth/currentIUserType", async (_, { rejectWithValue }) => {
  try {
    const token = await SecureStore.getItemAsync("auth_token");

    if (!token) {
      return rejectWithValue("No authentication token found");
    }

    const response = await axiosClient.get("/auth/user/logged");

    console.log(response, "logged api response");

    return response.data.data as IUserType;
  } catch (error: any) {
    await SecureStore.deleteItemAsync("auth_token");

    return rejectWithValue(error.response?.data?.message || "Session expired");
  }
});

// ================= LOGOUT =================

export const logoutUserAction = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>("auth/logout", async (_, { rejectWithValue }) => {
  try {
    await axiosClient.post("/auth/user/signOut");
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Failed to sign out";
    return rejectWithValue(message);
  } finally {
    await SecureStore.deleteItemAsync("auth_token");
  }
});

export const logoutIUserType = logoutUserAction;

// ================= SLICE =================

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Set IUserType after login, profile update, etc.
    setIUserType: (state, action: PayloadAction<IUserType | null>) => {
      state.IUserType = action.payload;
      state.isAuthenticated = !!action.payload;
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // REGISTER
      .addCase(registerUserAction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUserAction.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(registerUserAction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed";
      })

      // LOGIN
      .addCase(loginUserAction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUserAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.IUserType = action.payload.IUserType;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(loginUserAction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed";
      })

      // CURRENT IUserType
      .addCase(getCurrentUerAction.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCurrentUerAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.IUserType = action.payload;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(getCurrentUerAction.rejected, (state) => {
        state.IUserType = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        state.isInitialized = true;
      })

      // LOGOUT
      .addCase(logoutUserAction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutUserAction.fulfilled, (state) => {
        state.IUserType = null;
        state.isAuthenticated = false;
        state.isInitialized = true;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(logoutUserAction.rejected, (state) => {
        state.IUserType = null;
        state.isAuthenticated = false;
        state.isInitialized = true;
        state.isLoading = false;
        state.error = null;
      });
  },
});

export const { setIUserType, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
