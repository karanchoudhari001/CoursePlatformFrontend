import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import authReducer from './REDUX_SLICES/Auth_api/authSlice';
import courseReducer from './REDUX_SLICES/Course_api/courseSlice';
import paymentReducer from './REDUX_SLICES/Payment_api/paymentSlice';
import uiReducer from './REDUX_SLICES/UI_api/uiSlice';

import { authApi } from './REDUX_SLICES/Auth_api/authApi';
import { courseApi } from './REDUX_SLICES/Course_api/courseApi';
import { paymentApi } from './REDUX_SLICES/Payment_api/paymentApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    course: courseReducer,
    payment: paymentReducer,
    ui: uiReducer,
    [authApi.reducerPath]: authApi.reducer,
    [courseApi.reducerPath]: courseApi.reducer,
    [paymentApi.reducerPath]: paymentApi.reducer,
  },
  middleware: (getDefault) =>
    getDefault({ serializableCheck: false }).concat(
      authApi.middleware,
      courseApi.middleware,
      paymentApi.middleware
    ),
});

setupListeners(store.dispatch);