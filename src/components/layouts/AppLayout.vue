<script setup lang="ts">
import Sidebar from './Sidebar.vue';
import Navbar from './Navbar.vue';
import { useUiStore } from '@/stores/ui.store';

const uiStore = useUiStore();
</script>

<template>
  <div class="min-h-screen bg-background font-sans">
    <Sidebar />
    <div
      class="flex flex-col transition-all duration-300"
      :class="uiStore.isSidebarOpen ? 'md:pl-64' : 'pl-0'"
    >
      <Navbar />
      <main class="flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>
