import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loginModalOpen: false,
  loginModalMessage: '',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openLoginModal(state, action) {
      state.loginModalOpen = true;
      state.loginModalMessage = action.payload?.message || '';
    },
    closeLoginModal(state) {
      state.loginModalOpen = false;
      state.loginModalMessage = '';
    },
  },
});

export const { openLoginModal, closeLoginModal } = uiSlice.actions;
export const selectLoginModal = (state) => state.ui;
export default uiSlice.reducer;