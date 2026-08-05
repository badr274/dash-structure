/**
 * Query Key Factory Pattern for LMS Vue Query
 * Ensures predictable cache keys and effortless query invalidation across the app.
 */
export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  courses: {
    all: ['courses'] as const,
    lists: () => [...queryKeys.courses.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.courses.lists(), { filters }] as const,
    details: () => [...queryKeys.courses.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.courses.details(), id] as const,
    syllabus: (courseId: string) => [...queryKeys.courses.detail(courseId), 'syllabus'] as const,
  },
  assignments: {
    all: ['assignments'] as const,
    lists: () => [...queryKeys.assignments.all, 'list'] as const,
    byCourse: (courseId: string) => [...queryKeys.assignments.all, 'course', courseId] as const,
    details: () => [...queryKeys.assignments.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.assignments.details(), id] as const,
    submissions: (assignmentId: string) => [...queryKeys.assignments.detail(assignmentId), 'submissions'] as const,
  },
  quizzes: {
    all: ['quizzes'] as const,
    byCourse: (courseId: string) => [...queryKeys.quizzes.all, 'course', courseId] as const,
    detail: (id: string) => [...queryKeys.quizzes.all, 'detail', id] as const,
    session: (quizId: string) => [...queryKeys.quizzes.detail(quizId), 'session'] as const,
  },
  users: {
    all: ['users'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.users.all, 'list', { filters }] as const,
    detail: (id: string) => [...queryKeys.users.all, 'detail', id] as const,
    students: () => [...queryKeys.users.all, 'students'] as const,
    instructors: () => [...queryKeys.users.all, 'instructors'] as const,
  },
} as const;
