export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh-token',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
  },
  COURSES: {
    BASE: '/courses',
    DETAIL: (id: string) => `/courses/${id}`,
    SYLLABUS: (id: string) => `/courses/${id}/syllabus`,
    ENROLL: (id: string) => `/courses/${id}/enroll`,
  },
  ASSIGNMENTS: {
    BASE: '/assignments',
    BY_COURSE: (courseId: string) => `/courses/${courseId}/assignments`,
    SUBMIT: (id: string) => `/assignments/${id}/submit`,
    GRADE: (submissionId: string) => `/submissions/${submissionId}/grade`,
  },
  QUIZZES: {
    BASE: '/quizzes',
    START: (quizId: string) => `/quizzes/${quizId}/start`,
    SUBMIT_ANSWER: (quizId: string) => `/quizzes/${quizId}/answers`,
    FINALIZE: (quizId: string) => `/quizzes/${quizId}/finalize`,
  },
  USERS: {
    BASE: '/users',
    PROFILE: '/users/profile',
    STUDENTS: '/users/students',
    INSTRUCTORS: '/users/instructors',
  },
} as const;
