import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  setLoading, 
  setError, 
  setCourses, 
  addCourse as addCourseAction,
  updateCourse as updateCourseAction,
  removeCourse as removeCourseAction
} from '../store/redux/coursesSlice';
import { getCourses, createCourse, updateCourse, deleteCourse } from '../services/api/courseApi';

/**
 * Custom hook untuk mengelola courses menggunakan Redux
 * @returns {Object} courses state dari Redux dan fungsi CRUD
 */
const useCourses = () => {
  const dispatch = useDispatch();
  
  // Ambil state dari Redux store
  const { courses, loading, error } = useSelector((state) => state.courses);

  // Fetch courses dari API
  const fetchCourses = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const data = await getCourses();
      dispatch(setCourses(data));
    } catch (err) {
      dispatch(setError(err.message || 'Gagal mengambil data courses'));
      console.error('Error fetching courses:', err);
    }
  }, [dispatch]);

  // Auto-fetch saat komponen mount
  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // CREATE - Tambah course baru
  const addCourse = async (courseData) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const newCourse = await createCourse(courseData);
      dispatch(addCourseAction(newCourse));
      return newCourse;
    } catch (err) {
      dispatch(setError(err.message || 'Gagal menambah course'));
      console.error('Error creating course:', err);
      throw err;
    }
  };

  // UPDATE - Edit course
  const editCourse = async (id, courseData) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const updatedCourse = await updateCourse(id, courseData);
      dispatch(updateCourseAction(updatedCourse));
      return updatedCourse;
    } catch (err) {
      dispatch(setError(err.message || 'Gagal mengupdate course'));
      console.error('Error updating course:', err);
      throw err;
    }
  };

  // DELETE - Hapus course
  const removeCourse = async (id) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      await deleteCourse(id);
      dispatch(removeCourseAction(id));
    } catch (err) {
      dispatch(setError(err.message || 'Gagal menghapus course'));
      console.error('Error deleting course:', err);
      throw err;
    }
  };

  // Refresh data dari API
  const refreshCourses = () => {
    fetchCourses();
  };

  return {
    courses,
    loading,
    error,
    addCourse,
    editCourse,
    removeCourse,
    refreshCourses,
  };
};

export default useCourses;
