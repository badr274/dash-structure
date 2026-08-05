import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';
import { useAuthStore } from '@stores/auth.store';
import type { Role } from '@core/permissions';

export function authGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext
) {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const allowedRoles = to.meta.roles as Role[] | undefined;

  if (requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } });
  }

  if (to.name === 'login' && authStore.isAuthenticated) {
    return next({ name: 'courses-list' });
  }

  if (allowedRoles && authStore.user) {
    const userRole = authStore.user.role as Role;
    if (!allowedRoles.includes(userRole)) {
      return next({ name: 'courses-list' });
    }
  }

  return next();
}
