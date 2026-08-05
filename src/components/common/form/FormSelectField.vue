<script setup lang="ts">
import { useField } from 'vee-validate';

interface SelectOption {
  label: string;
  value: string | number;
}

const props = defineProps<{
  name: string;
  label: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
}>();

const { value, errorMessage, meta } = useField<string | number>(() => props.name);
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
    <select
      :id="name"
      v-model="value"
      :disabled="disabled"
      class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
      :class="{
        'border-destructive focus-visible:ring-destructive': meta.touched && errorMessage,
      }"
    >
      <option value="" disabled selected>{{ placeholder || 'Select an option' }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="meta.touched && errorMessage" class="text-xs font-medium text-destructive animate-in fade-in-50">
      {{ errorMessage }}
    </p>
  </div>
</template>
