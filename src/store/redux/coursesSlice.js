import { createSlice } from '@reduxjs/toolkit';

/**
 * Courses Slice - Redux Toolkit
 * Mengelola state courses secara global
 */

// Initial State
const initialState = {
  courses: [], // Array kosong untuk menyimpan data dari API
  loading: false,
  error: null,
};

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Set error state
    setError: (state, action) => {
      state.error = action.payload;
    },
    
    // Set courses dari API (GET)
    setCourses: (state, action) => {
      state.courses = action.payload;
      state.loading = false;
      state.error = null;
    },
    
    // Tambah course baru (CREATE)
    addCourse: (state, action) => {
      state.courses.push(action.payload);
      state.loading = false;
      state.error = null;
    },
    
    // Update course berdasarkan ID (UPDATE)
    updateCourse: (state, action) => {
      const index = state.courses.findIndex(course => course.id === action.payload.id);
      if (index !== -1) {
        state.courses[index] = action.payload;
      }
      state.loading = false;
      state.error = null;
    },
    
    // Hapus course berdasarkan ID (DELETE)
    removeCourse: (state, action) => {
      state.courses = state.courses.filter(course => course.id !== action.payload);
      state.loading = false;
      state.error = null;
    },
  },
});

// Export actions
export const {
  setLoading,
  setError,
  setCourses,
  addCourse,
  updateCourse,
  removeCourse,
} = coursesSlice.actions;

// Export reducer
export default coursesSlice.reducer;
