<template>
  <span class="d-flex align-center ga-2">
    <v-icon :icon="icon" :color="color" size="small"></v-icon>
    <span class="text-body-2 font-weight-medium">{{ props.value }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TIncidentSeverity } from '../type/incdent'
import { severityColorMap } from '../utils/colorMaps'
import { severityIconMap } from '../utils/iconMaps'

const props = defineProps<{
  value: TIncidentSeverity
}>()

const color = computed(() => severityColorMap[props.value] || 'grey')
const icon = computed(() => severityIconMap[props.value] || 'mdi-help-circle')
</script>
