import { z } from 'zod';
import { toTypedSchema } from '@vee-validate/zod';


export const createCourseZodSchema = z.object({
  title: z.string().min(3, 'Course title must be at least 3 characters').max(100),
  code: z.string().min(2, 'Course code is required (e.g. CS101)').max(10),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Please select a category'),
});

export const createCourseSchema = toTypedSchema(createCourseZodSchema);
