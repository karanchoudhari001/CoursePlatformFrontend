import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../../../SERVICES/baseQuery';

export const paymentApi = createApi({
  reducerPath: 'paymentApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Payment', 'MyCourses'], // MyCourses tag zaroori hai
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (body) => ({
        url: '/payment/order',
        method: 'POST',
        data: body,
      }),
      transformResponse: (response) => response.data,
    }),
    verifyPayment: builder.mutation({
      query: (body) => ({
        url: '/payment/verify',
        method: 'POST',
        data: body,
      }),
      invalidatesTags: ['Payment', 'MyCourses'], // <-- Ye line cache clear karegi
      transformResponse: (response) => response.data,
    }),
  }),
});

export const { useCreateOrderMutation, useVerifyPaymentMutation } = paymentApi;