import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../services/api";
import { getErrorMessage } from "../utils/data";

export const login = createAsyncThunk("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/login/", payload);
    localStorage.setItem("accessToken", data.access_token);
    return data.user;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const register = createAsyncThunk("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/register/", payload);
    localStorage.setItem("accessToken", data.access_token);
    return data.user;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const loadMe = createAsyncThunk("auth/me", async (_, { rejectWithValue }) => {
  if (!localStorage.getItem("accessToken")) return null;
  try {
    const { data } = await api.get("/auth/me/");
    return data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, loading: false, error: null },
  reducers: {
    logoutLocal(state) {
      state.user = null;
      state.error = null;
      localStorage.removeItem("accessToken");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(loadMe.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(loadMe.rejected, (state) => {
        state.user = null;
        localStorage.removeItem("accessToken");
      });
  }
});

export const { logoutLocal } = authSlice.actions;
export default authSlice.reducer;
