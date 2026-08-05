export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
  avatarUrl?: string;
  status: 'ACTIVE' | 'INACTIVE';
  enrolledCoursesCount?: number;
}
