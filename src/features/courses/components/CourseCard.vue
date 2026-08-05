<script setup lang="ts">
import StatusBadge from '@/components/common/StatusBadge.vue';
import type { Course } from '../types/course.types';

defineProps<{
  course: Course;
}>();
</script>

<template>
  <div class="group relative flex flex-col justify-between rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/50 text-left">
    <div>
      <div class="flex items-center justify-between gap-2 mb-3">
        <span class="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground">
          {{ course.code }}
        </span>
        <StatusBadge :status="course.status" />
      </div>

      <h3 class="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
        {{ course.title }}
      </h3>
      
      <p class="text-sm text-muted-foreground mt-2 line-clamp-2">
        {{ course.description }}
      </p>
    </div>

    <div class="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
      <div class="flex items-center gap-1.5">
        <span class="font-medium text-foreground">{{ course.instructorName }}</span>
      </div>
      <span>{{ course.totalStudents }} Enrolled</span>
    </div>
  </div>
</template>
