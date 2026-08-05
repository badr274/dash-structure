import { http } from '@/core/api/axios-client';
import { API_ENDPOINTS } from '@/core/api/api-endpoints';
import type { Course, CourseFilters, CreateCourseDTO } from '../types/course.types';
import type { PaginatedResponse } from '@/core/types';

export const coursesApi = {
  getCourses: (filters?: CourseFilters) => {
    return http.get<PaginatedResponse<Course>>(API_ENDPOINTS.COURSES.BASE, { params: filters });
  },

  getCourseById: (id: string) => {
    return http.get<Course>(API_ENDPOINTS.COURSES.DETAIL(id));
  },

  createCourse: (payload: CreateCourseDTO) => {
    return http.post<Course>(API_ENDPOINTS.COURSES.BASE, payload);
  },

  deleteCourse: (id: string) => {
    return http.delete<void>(API_ENDPOINTS.COURSES.DETAIL(id));
  },
};
