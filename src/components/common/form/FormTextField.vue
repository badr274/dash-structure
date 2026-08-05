<script setup lang="ts">
import { useField } from 'vee-validate';

const props = defineProps<{
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  hint?: string;
  disabled?: boolean;
}>();

const { value, errorMessage, meta } = useField<string>(() => props.name);
</script>

<template>
  <div class="space-y-1.5 text-left">
    <label
      :for="name"
      class="block text-sm font-medium transition-colors"
      :class="meta.touched && errorMessage ? 'text-destructive' : 'text-foreground'"
    >
      {{ label }}
    </label>
    <div class="relative">
      <input
        :id="name"
        v-model="value"
        :type="type || 'text'"
        :placeholder="placeholder"
        :disabled="disabled"
        class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
        :class="{
          'border-destructive focus-visible:ring-destructive': meta.touched && errorMessage,
        }"
      />
    </div>
    <p v-if="hint && !errorMessage" class="text-xs text-muted-foreground">{{ hint }}</p>
    <p v-if="meta.touched && errorMessage" class="text-xs font-medium text-destructive animate-in fade-in-50">
      {{ errorMessage }}
    </p>
  </div>
</template>
