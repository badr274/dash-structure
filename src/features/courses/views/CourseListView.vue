<script setup lang="ts">
import { ref } from 'vue';
import PageHeader from '@/components/common/PageHeader.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import CourseCard from '../components/CourseCard.vue';
import { useCoursesQuery } from '../composables/useCoursesQuery';
import type { CourseFilters, Course } from '../types/course.types';

const filters = ref<CourseFilters>({
  page: 1,
  limit: 10,
  search: '',
});

// Demo sample courses fallback for visualization
const sampleCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced Vue 3 & Composition API Masterclass',
    code: 'VUE-301',
    description: 'Learn enterprise patterns, custom composables, Pinia state management, and Vue Query.',
    instructorName: 'Dr. Sarah Connor',
    category: 'Frontend Engineering',
    totalStudents: 142,
    status: 'ACTIVE',
    createdAt: '2026-01-15',
  },
  {
    id: '2',
    title: 'Distributed Microservices with Node.js & Docker',
    code: 'BACK-402',
    description: 'Build fault-tolerant microservices, message queues, and API gateways.',
    instructorName: 'Prof. Alex Mercer',
    category: 'Backend Architecture',
    totalStudents: 98,
    status: 'ACTIVE',
    createdAt: '2026-02-10',
  },
  {
    id: '3',
    title: 'UI/UX Design Systems with Shadcn & Tailwind',
    code: 'DES-105',
    description: 'Design accessible, dark-mode ready UI component libraries for enterprise web apps.',
    instructorName: 'Elena Rostova',
    category: 'Design Systems',
    totalStudents: 215,
    status: 'COMPLETED',
    createdAt: '2026-03-01',
  },
];

// Vue Query fetching hook
const { data, isLoading } = useCoursesQuery(filters);
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Course Catalog"
      description="Manage LMS curriculum, enrolled students, and syllabus modules."
    >
      <template #actions>
        <button class="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
          + Create New Course
        </button>
      </template>
    </PageHeader>

    <!-- Filters & Search -->
    <div class="flex items-center gap-4">
      <input
        v-model="filters.search"
        type="text"
        placeholder="Search courses by title or code..."
        class="h-10 w-full max-w-sm rounded-md border border-input bg-card px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>

    <!-- Course Grid -->
    <div v-if="sampleCourses.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <CourseCard v-for="course in sampleCourses" :key="course.id" :course="course" />
    </div>

    <!-- Empty State -->
    <EmptyState
      v-else-if="!isLoading && (!data || data.items.length === 0)"
      title="No courses found"
      description="No courses match your active search filters. Try adjusting your query."
    />
  </div>
</template>
