<script setup lang="ts">
import { useForm } from 'vee-validate';
import FormTextField from '@/components/common/form/FormTextField.vue';
import { loginSchema } from '../schemas/auth.schema';
import { useAuthStore } from '@/stores/auth.store';

const authStore = useAuthStore();

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: loginSchema,
});

const onSubmit = handleSubmit(async (values) => {
  // Demo Login Action
  authStore.setSession('fake-jwt-token-12345', {
    id: 'usr_1',
    name: 'Fawry User',
    email: values.email,
    role: 'INSTRUCTOR',
  });
});
</script>

<template>
  <form @submit="onSubmit" class="space-y-4 max-w-sm w-full mx-auto p-6 rounded-lg border border-border bg-card shadow-sm">
    <div class="text-center mb-6">
      <h2 class="text-xl font-bold text-foreground">Sign In to LMS</h2>
      <p class="text-xs text-muted-foreground mt-1">Enter your credentials to access your portal</p>
    </div>

    <!-- Reusable DRY Form Field Component -->
    <FormTextField
      name="email"
      label="Email Address"
      placeholder="instructor@lms.edu"
      type="email"
    />

    <!-- Reusable DRY Form Field Component -->
    <FormTextField
      name="password"
      label="Password"
      placeholder="••••••••"
      type="password"
    />

    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full h-10 rounded-md bg-primary text-primary-foreground font-medium text-sm transition-colors hover:bg-primary/90 disabled:opacity-50 mt-2"
    >
      {{ isSubmitting ? 'Authenticating...' : 'Sign In' }}
    </button>
  </form>
</template>
