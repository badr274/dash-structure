export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  totalPoints: number;
  status: 'PUBLISHED' | 'DRAFT' | 'CLOSED';
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  fileUrl: string;
  grade?: number;
  feedback?: string;
  status: 'GRADED' | 'PENDING';
}
