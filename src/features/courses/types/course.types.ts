import type { PaginationParams } from '@/core/types';

export interface Course {
  id: string;
  title: string;
  code: string;
  description: string;
  instructorName: string;
  category: string;
  totalStudents: number;
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED' | 'COMPLETED';
  createdAt: string;
  thumbnailUrl?: string;
}

export interface CourseFilters extends PaginationParams {
  category?: string;
  status?: string;
}

export interface CreateCourseDTO {
  title: string;
  code: string;
  description: string;
  category: string;
}
