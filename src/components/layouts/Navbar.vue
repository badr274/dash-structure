<script setup lang="ts">
import { useUiStore } from '@/stores/ui.store';
import { useThemeStore } from '@/stores/theme.store';
import { useAuthStore } from '@/stores/auth.store';

const uiStore = useUiStore();
const themeStore = useThemeStore();
const authStore = useAuthStore();
</script>

<template>
  <header class="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card/80 px-6 backdrop-blur-md">
    <div class="flex items-center gap-4">
      <button
        @click="uiStore.toggleSidebar"
        class="p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <span class="text-sm font-medium text-muted-foreground">LMS Portal</span>
    </div>

    <div class="flex items-center gap-3">
      <!-- Dark mode toggle -->
      <button
        @click="themeStore.toggleTheme"
        class="p-2 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground"
        title="Toggle Theme"
      >
        <span v-if="themeStore.isDark">🌙</span>
        <span v-else>☀️</span>
      </button>

      <!-- Logout button -->
      <button
        @click="authStore.logout"
        class="px-3 py-1.5 rounded-md text-xs font-medium border border-border hover:bg-destructive hover:text-destructive-foreground transition-colors"
      >
        Logout
      </button>
    </div>
  </header>
</template>
