import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  accessToken: null,
  initialized: false, // becomes true after first refresh attempt
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.initialized = true;
    },
    setAccessToken(state, action) {
      state.accessToken = action.payload;
    },
    setInitialized(state, action) {
      state.initialized = action.payload;
    },
    clearAuth(state) {
      state.user = null;
      state.accessToken = null;
      state.initialized = true;
    },
  },
});

export const { setAuth, setAccessToken, setInitialized, clearAuth } =
  authSlice.actions;

export const selectUser = (state) => state.auth.user;
export const selectAccessToken = (state) => state.auth.accessToken;
export const selectIsAuthenticated = (state) => !!state.auth.user;
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin';
export const selectInitialized = (state) => state.auth.initialized;

export default authSlice.reducer;