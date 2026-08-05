import type { RouteRecordRaw } from 'vue-router';

export const assignmentRoutes: RouteRecordRaw[] = [
  {
    path: '/assignments',
    name: 'assignments-list',
    component: () => import('./views/AssignmentsListView.vue'),
    meta: { requiresAuth: true },
  },
];
