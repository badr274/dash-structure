import type { RouteRecordRaw } from 'vue-router';

export const courseRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/courses',
  },
  {
    path: '/courses',
    name: 'courses-list',
    component: () => import('./views/CourseListView.vue'),
    meta: { requiresAuth: true },
  },
];
