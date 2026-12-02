import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  filters: {
    category: '',
    search: '',
  },
};

const courseSlice = createSlice({
  name: 'course',
  initialState,
  reducers: {
    setCourseFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetCourseFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

export const { setCourseFilters, resetCourseFilters } = courseSlice.actions;
export const selectCourseFilters = (state) => state.course.filters;
export default courseSlice.reducer;