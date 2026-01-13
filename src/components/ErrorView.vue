<template>
  <v-alert type="error" variant="tonal" prominent border="start" class="my-4">
    <v-alert-title class="text-h6 mb-2">Error</v-alert-title>
    {{ message }}
  </v-alert>
</template>

<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>
