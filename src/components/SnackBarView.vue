<template>
  <v-snackbar
    :color="variant"
    :timeout="timeout"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    {{ message }}
    <template v-slot:actions>
      <v-btn variant="text" @click="$emit('update:modelValue', false)">
        {{ closeText }}
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">
export interface SnackBarProps {
  message: string
  variant?: 'success' | 'error'
  timeout?: number
  closeText?: string
}

withDefaults(defineProps<SnackBarProps>(), {
  variant: 'success',
  timeout: 3000,
  closeText: 'Close',
})

defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>
