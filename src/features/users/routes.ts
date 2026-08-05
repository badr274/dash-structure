import type { RouteRecordRaw } from 'vue-router';

export const userRoutes: RouteRecordRaw[] = [
  {
    path: '/users',
    name: 'users-list',
    component: () => import('./views/UsersListView.vue'),
    meta: { requiresAuth: true, roles: ['ADMIN'] },
  },
];
