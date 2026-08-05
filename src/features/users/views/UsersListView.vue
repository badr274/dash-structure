<script setup lang="ts">
import { Card } from '@ui';
import { Can } from '@core/permissions';
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-foreground">Students & Users Management</h1>
        <p class="text-muted-foreground">Manage system users, instructors and student enrollments</p>
      </div>
    </div>

    <Can permission="user:manage">
      <Card class="p-8 text-center text-muted-foreground">
        Admin User Management portal is ready.
      </Card>
    </Can>
  </div>
</template>
