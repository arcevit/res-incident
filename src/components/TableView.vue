<template>
  <v-data-table
    :items="items"
    :headers="headers"
    :items-per-page="10"
    :items-length="totalItems"
    class="elevation-1 rounded-lg"
    density="comfortable"
    :loading="isLoading"
  >
    <!-- Forward all slots to parent -->
    <template v-for="(_, name) in $slots" v-slot:[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import type { VDataTable } from 'vuetify/components/VDataTable'

type TDataTableHeaders = VDataTable['$props']['headers']

defineProps<{
  items: Array<Record<string, unknown>>
  headers: TDataTableHeaders
  totalItems?: number
  isLoading?: boolean
}>()
</script>
