<script setup lang="ts">
import { onMounted } from 'vue';
import AppLayout from '@components/layouts/AppLayout.vue';
import { useThemeStore } from '@stores/theme.store';
import { useAuthStore } from '@stores/auth.store';

const themeStore = useThemeStore();
const authStore = useAuthStore();

onMounted(() => {
  themeStore.initTheme();
});
</script>

<template>
  <AppLayout v-if="authStore.isAuthenticated">
    <router-view />
  </AppLayout>

  <router-view v-else />
</template>
