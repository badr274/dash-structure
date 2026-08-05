<script setup lang="ts">
import { useUiStore } from '@stores/ui.store';
import { useAuthStore } from '@stores/auth.store';
import { Can } from '@core/permissions';

const uiStore = useUiStore();
const authStore = useAuthStore();

const navigation = [
  { name: 'Courses', href: '/courses', icon: 'BookOpen' },
  { name: 'Assignments', href: '/assignments', icon: 'FileText' },
  { name: 'Quizzes & Exams', href: '/quizzes', icon: 'HelpCircle' },
];
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transition-transform duration-300 md:translate-x-0"
    :class="{ '-translate-x-full': !uiStore.isSidebarOpen }"
  >
    <div class="flex h-16 items-center border-b border-border px-6">
      <div class="flex items-center gap-2">
        <div class="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
          LMS
        </div>
        <span class="font-bold text-lg text-foreground tracking-tight">Enterprise LMS</span>
      </div>
    </div>

    <div class="px-4 py-6">
      <div class="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-3">
        Navigation
      </div>
      <nav class="space-y-1">
        <router-link
          v-for="item in navigation"
          :key="item.name"
          :to="item.href"
          class="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-foreground hover:bg-accent hover:text-accent-foreground"
          active-class="bg-primary/10 text-primary font-semibold"
        >
          <span>{{ item.name }}</span>
        </router-link>

        <Can permission="user:manage">
          <router-link
            to="/users"
            class="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors text-foreground hover:bg-accent hover:text-accent-foreground"
            active-class="bg-primary/10 text-primary font-semibold"
          >
            <span>Students & Users</span>
          </router-link>
        </Can>
      </nav>
    </div>

    <div class="absolute bottom-0 inset-x-0 border-t border-border p-4 bg-card">
      <div class="flex items-center gap-3">
        <div class="h-9 w-9 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
          {{ authStore.user?.name?.charAt(0) || 'U' }}
        </div>
        <div class="flex flex-col text-left overflow-hidden">
          <span class="text-sm font-medium text-foreground truncate">{{ authStore.user?.name || 'Guest User' }}</span>
          <span class="text-xs text-muted-foreground uppercase">{{ authStore.user?.role || 'STUDENT' }}</span>
        </div>
      </div>
    </div>
  </aside>
</template>
