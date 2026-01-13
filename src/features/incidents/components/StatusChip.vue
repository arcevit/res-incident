<template>
  <v-chip :color="color" label size="small" class="font-weight-medium px-3">
    {{ props.value }}
  </v-chip>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TIncidentStatus } from '../type/incdent'
import { statusColorMap } from '../utils/colorMaps'

const props = defineProps<{
  value: TIncidentStatus
}>()

const color = computed(() => statusColorMap[props.value] || 'grey')
</script>
