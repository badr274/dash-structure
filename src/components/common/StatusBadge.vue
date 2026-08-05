<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  status: 'ACTIVE' | 'PENDING' | 'COMPLETED' | 'DRAFT' | 'ARCHIVED' | string;
}>();

const badgeStyle = computed(() => {
  switch (props.status?.toUpperCase()) {
    case 'ACTIVE':
    case 'COMPLETED':
    case 'PUBLISHED':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20';
    case 'PENDING':
    case 'IN_PROGRESS':
      return 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/20';
    case 'DRAFT':
    case 'ARCHIVED':
      return 'bg-slate-500/15 text-slate-700 dark:text-slate-400 border-slate-500/20';
    default:
      return 'bg-primary/10 text-primary border-primary/20';
  }
});
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider transition-colors"
    :class="badgeStyle"
  >
    {{ status }}
  </span>
</template>
