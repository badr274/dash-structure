export type Role = 'ADMIN' | 'INSTRUCTOR' | 'STUDENT';

export type Permission =
  // Course Permissions
  | 'course:read'
  | 'course:create'
  | 'course:update'
  | 'course:delete'
  // Assignment Permissions
  | 'assignment:read'
  | 'assignment:create'
  | 'assignment:submit'
  | 'assignment:grade'
  // Quiz Permissions
  | 'quiz:read'
  | 'quiz:take'
  | 'quiz:manage'
  // User Management
  | 'user:manage';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: [
    'course:read',
    'course:create',
    'course:update',
    'course:delete',
    'assignment:read',
    'assignment:create',
    'assignment:submit',
    'assignment:grade',
    'quiz:read',
    'quiz:take',
    'quiz:manage',
    'user:manage',
  ],
  INSTRUCTOR: [
    'course:read',
    'course:create',
    'course:update',
    'assignment:read',
    'assignment:create',
    'assignment:grade',
    'quiz:read',
    'quiz:manage',
  ],
  STUDENT: [
    'course:read',
    'assignment:read',
    'assignment:submit',
    'quiz:read',
    'quiz:take',
  ],
};
