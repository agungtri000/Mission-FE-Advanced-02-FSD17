import { configureStore } from '@reduxjs/toolkit';
import coursesReducer from './coursesSlice';

/**
 * Redux Store Configuration
 * Mendaftarkan semua reducer ke dalam store
 */

const store = configureStore({
  reducer: {
    courses: coursesReducer,
  },
});

export default store;
