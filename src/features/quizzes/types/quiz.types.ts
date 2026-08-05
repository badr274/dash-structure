export interface Question {
  id: string;
  text: string;
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'ESSAY';
  options?: string[];
  points: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  durationMinutes: number;
  passingScore: number;
  questions: Question[];
  status: 'ACTIVE' | 'DRAFT';
}
