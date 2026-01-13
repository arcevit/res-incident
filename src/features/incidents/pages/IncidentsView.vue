<template>
  <v-container fluid class="mx-auto px-4 py-6" style="max-width: 1400px">
    <CircularLoading v-if="isLoading && !hasInitialLoadOccurred" />
    <ErrorView v-else-if="isError" :message="`Error: ${error?.message}`" />

    <div v-else>
      <div>
        <v-select
          v-model="incidentsValue"
          :items="incidentsOptions"
          label="Filter by urgency"
          chips
          multiple
          max-width="400"
          variant="underlined"
        ></v-select>
      </div>
      <Table
        v-if="incidentsData && incidentsData.length > 0"
        :items="incidentsData"
        :headers="headers"
        :totalItems="incidentsData.length"
        :isLoading="isFetching"
      >
        <template v-slot:[`item.status`]="{ value }">
          <StatusChip :value="value" />
        </template>
        <template v-slot:[`item.severity`]="{ value }">
          <SeverityView :value="value" />
        </template>
        <template v-slot:[`item.createdAt`]="{ value }">
          <span class="text-body-2">
            {{ formatDate(value) }}
          </span>
        </template>
        <template v-slot:[`item.actions`]="{ item }">
          <v-btn
            size="small"
            @click="viewIncidentDetails(item.id)"
            variant="text"
            color="primary"
            class="text-none"
          >
            View Details
          </v-btn>
        </template>
      </Table>
      <v-alert
        v-else-if="incidentsData && incidentsData.length === 0"
        type="info"
        variant="tonal"
        class="mt-4"
      >
        No incidents found.
      </v-alert>
    </div>
  </v-container>
</template>

<script setup lang="ts">
import StatusChip from '../components/StatusChip.vue'
import SeverityView from '../components/SeverityView.vue'
import { incidentTableHeaders } from '../utils/tableHeaders'
import { Table, ErrorView, CircularLoading } from '@/components'
import { formatDate } from '../utils/dateTime'
import { useRouter } from 'vue-router'
import { incidentSeverities } from '../utils/constants'
import { computed, shallowRef, watch } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import axiosInstance from '@/core/apiUtils/axios'
import { incidentConfig } from '@/core/config/config'
import type { TIncident } from '../type/incdent'
const {
  get_incidents: { queryKey, url },
} = incidentConfig

const headers = incidentTableHeaders
const incidentsOptions = shallowRef(incidentSeverities)
const incidentsValue = shallowRef([])
const hasInitialLoadOccurred = shallowRef(false)

const {
  isLoading,
  isError,
  data: incidentsData,
  error,
  isFetching,
} = useQuery<TIncident[]>({
  queryKey: computed(() => queryKey(incidentsValue.value)),
  queryFn: () => axiosInstance.get(url(incidentsValue.value)).then((res) => res.data),
  placeholderData: (previousData) => previousData,
})

const router = useRouter()

watch(
  incidentsData,
  (newIncident) => {
    if (newIncident && !hasInitialLoadOccurred.value) {
      hasInitialLoadOccurred.value = true
    }
  },
  { immediate: true },
)

function viewIncidentDetails(incidentId: string) {
  router.push({ name: 'incidentDetails', params: { id: incidentId } })
}
</script>
