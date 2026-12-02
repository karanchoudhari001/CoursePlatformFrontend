import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '../../../SERVICES/baseQuery';

export const courseApi = createApi({
  reducerPath: 'courseApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Courses', 'Course', 'MyCourses'],
  endpoints: (builder) => ({
    // ... purane endpoints same rahenge ...
    listCourses: builder.query({
      query: () => ({ url: '/courses', method: 'GET' }),
      providesTags: ['Courses'],
      transformResponse: (response) => response?.data?.courses || [],
    }),
    getCourse: builder.query({
      query: (id) => ({ url: `/courses/${id}`, method: 'GET' }),
      providesTags: (result, error, id) => [{ type: 'Course', id }],
      transformResponse: (response) => response?.data?.course,
    }),
    getFullVideo: builder.query({
      query: (id) => ({ url: `/courses/${id}/full-video`, method: 'GET' }),
      transformResponse: (response) => response?.data,
    }),
    listMyCourses: builder.query({
      query: () => ({ url: '/me/courses', method: 'GET' }),
      providesTags: ['MyCourses'],
      transformResponse: (response) => response?.data?.courses || [],
    }),
    adminListCourses: builder.query({
      query: () => ({ url: '/admin/courses', method: 'GET' }),
      providesTags: ['Courses'],
      transformResponse: (response) => response?.data?.courses || [],
    }),
    adminCreateCourse: builder.mutation({
      query: (formData) => ({
        url: '/admin/courses', method: 'POST', data: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
      invalidatesTags: ['Courses'],
    }),
    // Naya: Admin Edit Course
    adminUpdateCourse: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/admin/courses/${id}`,
        method: 'PATCH',
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
      invalidatesTags: (result, error, { id }) => ['Courses', { type: 'Course', id }],
    }),
    adminDeleteCourse: builder.mutation({
      query: (id) => ({ url: `/admin/courses/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Courses', 'MyCourses'],
    }),
  }),
});

export const {
  useListCoursesQuery,
  useGetCourseQuery,
  useGetFullVideoQuery,
  useListMyCoursesQuery,
  useAdminListCoursesQuery,
  useAdminCreateCourseMutation,
  useAdminUpdateCourseMutation, // <-- Naya
  useAdminDeleteCourseMutation,
} = courseApi;

// import { createApi } from '@reduxjs/toolkit/query/react';
// import { axiosBaseQuery } from '../../../SERVICES/baseQuery';

// export const courseApi = createApi({
//   reducerPath: 'courseApi',
//   baseQuery: axiosBaseQuery(),
//   tagTypes: ['Courses', 'Course', 'MyCourses'],
//   endpoints: (builder) => ({
//     listCourses: builder.query({
//       query: () => ({ url: '/courses', method: 'GET' }),
//       providesTags: ['Courses'],
//       transformResponse: (response) => response?.data?.courses || [],
//     }),
//     getCourse: builder.query({
//       query: (id) => ({ url: `/courses/${id}`, method: 'GET' }),
//       providesTags: (result, error, id) => [{ type: 'Course', id }],
//       transformResponse: (response) => response?.data?.course,
//     }),
//     getFullVideo: builder.query({
//       query: (id) => ({ url: `/courses/${id}/full-video`, method: 'GET' }),
//       transformResponse: (response) => response?.data,
//     }),
//     listMyCourses: builder.query({
//       query: () => ({ url: '/me/courses', method: 'GET' }),
//       providesTags: ['MyCourses'],
//       transformResponse: (response) => response?.data?.courses || [],
//     }),
//     // --- ADMIN ENDPOINTS ---
//     adminListCourses: builder.query({
//       query: () => ({ url: '/admin/courses', method: 'GET' }),
//       providesTags: ['Courses'],
//       transformResponse: (response) => response?.data?.courses || [],
//     }),
//     adminCreateCourse: builder.mutation({
//       query: (formData) => ({
//         url: '/admin/courses',
//         method: 'POST',
//         data: formData,
//         headers: { 'Content-Type': 'multipart/form-data' }, // Important for file upload
//       }),
//       invalidatesTags: ['Courses'],
//     }),
//     adminDeleteCourse: builder.mutation({
//       query: (id) => ({
//         url: `/admin/courses/${id}`,
//         method: 'DELETE',
//       }),
//       invalidatesTags: ['Courses', 'MyCourses'],
//     }),
//   }),
// });

// export const {
//   useListCoursesQuery,
//   useGetCourseQuery,
//   useGetFullVideoQuery,
//   useListMyCoursesQuery,
//   useAdminListCoursesQuery,
//   useAdminCreateCourseMutation,
//   useAdminDeleteCourseMutation,
// } = courseApi;