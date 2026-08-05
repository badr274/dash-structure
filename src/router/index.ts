import { createRouter, createWebHistory } from 'vue-router';
import { authGuard } from './guards/auth.guard';
import { authRoutes } from '@features/auth/routes';
import { courseRoutes } from '@features/courses/routes';
import { assignmentRoutes } from '@features/assignments/routes';
import { quizRoutes } from '@features/quizzes/routes';
import { userRoutes } from '@features/users/routes';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...authRoutes,
    ...courseRoutes,
    ...assignmentRoutes,
    ...quizRoutes,
    ...userRoutes,
  ],
});

router.beforeEach(authGuard);
