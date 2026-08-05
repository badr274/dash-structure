import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query';
import { computed, type Ref } from 'vue';
import { coursesApi } from '../api/courses.api';
import { queryKeys } from '@/core/query/query-keys';
import type { CourseFilters, CreateCourseDTO } from '../types/course.types';

export function useCoursesQuery(filters: Ref<CourseFilters>) {
  return useQuery({
    queryKey: computed(() => queryKeys.courses.list(filters.value)),
    queryFn: () => coursesApi.getCourses(filters.value),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCourseDetailQuery(courseId: Ref<string>) {
  return useQuery({
    queryKey: computed(() => queryKeys.courses.detail(courseId.value)),
    queryFn: () => coursesApi.getCourseById(courseId.value),
    enabled: computed(() => !!courseId.value),
  });
}

export function useCreateCourseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCourseDTO) => coursesApi.createCourse(payload),
    onSuccess: () => {
      // Invalidate courses list to refetch fresh data automatically
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.lists() });
    },
  });
}
