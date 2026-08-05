import type { RouteRecordRaw } from 'vue-router';

export const quizRoutes: RouteRecordRaw[] = [
  {
    path: '/quizzes',
    name: 'quizzes-list',
    component: () => import('./views/QuizzesListView.vue'),
    meta: { requiresAuth: true },
  },
];
