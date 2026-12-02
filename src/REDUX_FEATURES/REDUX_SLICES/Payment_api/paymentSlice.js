import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  lastOrder: null,
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setLastOrder(state, action) {
      state.lastOrder = action.payload;
    },
    clearLastOrder(state) {
      state.lastOrder = null;
    },
  },
});

export const { setLastOrder, clearLastOrder } = paymentSlice.actions;
export const selectLastOrder = (state) => state.payment.lastOrder;
export default paymentSlice.reducer;