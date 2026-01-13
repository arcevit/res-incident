<template>
  <v-container fluid class="mx-auto px-4 py-6" style="max-width: 1400px">
    <v-row class="mb-6">
      <v-col>
        <v-btn variant="text" @click="goBack" class="mb-3 text-none" prepend-icon="mdi-arrow-left">
          Back to Incidents
        </v-btn>
        <h1 class="text-h4 font-weight-bold">Incident Details</h1>
      </v-col>
    </v-row>

    <!-- Loading State -->
    <CircularLoading v-if="isGetIncidentLoading" />

    <!-- Error State -->
    <ErrorView
      v-if="isGetIncidentError"
      :message="`Error loading incident: ${incidentError?.message}`"
    />

    <!-- Incident Details -->
    <div v-else-if="incidentData">
      <v-card elevation="2" class="rounded-lg">
        <v-card-title class="bg-primary text-white pa-5">
          <span class="text-h5 font-weight-bold">{{ incidentData.id }}</span>
        </v-card-title>

        <v-card-text class="pa-6">
          <v-form ref="formRef">
            <v-row class="ma-0">
              <v-col cols="12" class="pb-4">
                <v-text-field
                  v-model="incidentData.title"
                  label="Title"
                  readonly
                  variant="outlined"
                  density="comfortable"
                  hide-details
                ></v-text-field>
              </v-col>

              <v-col cols="12" class="pb-4">
                <v-textarea
                  v-model="incidentData.description"
                  label="Description"
                  readonly
                  variant="outlined"
                  rows="4"
                  hide-details
                ></v-textarea>
              </v-col>

              <v-col cols="12" md="6" class="pb-4">
                <v-text-field
                  label="Severity"
                  readonly
                  variant="outlined"
                  density="comfortable"
                  hide-details
                >
                  <template v-slot:prepend-inner>
                    <SeverityView :value="incidentData.severity || 'nothing'" />
                  </template>
                </v-text-field>
              </v-col>

              <v-col cols="12" md="6" class="pb-4">
                <v-select
                  v-model="editableFields.status"
                  :items="statusOptions"
                  label="Status *"
                  variant="outlined"
                  density="comfortable"
                  :disabled="isIncidentUpdateLoading"
                  hide-details
                >
                  <template v-slot:selection="{ item }">
                    <StatusChip :value="item.value" />
                  </template>
                </v-select>
              </v-col>

              <v-col cols="12" md="6" class="pb-4">
                <v-text-field
                  v-model="incidentData.service.name"
                  label="Service Name"
                  readonly
                  variant="outlined"
                  density="comfortable"
                  hide-details
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" class="pb-4">
                <v-text-field
                  v-model="incidentData.service.id"
                  label="Service ID"
                  readonly
                  variant="outlined"
                  density="comfortable"
                  hide-details
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="6" class="pb-4">
                <v-select
                  v-model="editableFields.assigneeId"
                  :items="assigneeOptions"
                  label="Assignee"
                  variant="outlined"
                  density="comfortable"
                  item-title="displayName"
                  item-value="id"
                  clearable
                  :disabled="isIncidentUpdateLoading"
                  hide-details
                >
                  <template v-slot:selection="{ item }">
                    <div class="d-flex align-center">
                      <v-icon start size="small">mdi-account</v-icon>
                      {{ item.title }}
                    </div>
                  </template>
                </v-select>
              </v-col>

              <v-col cols="12" md="6" class="pb-4">
                <v-text-field
                  :model-value="formatDate(incidentData.createdAt)"
                  label="Created At"
                  readonly
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-calendar-clock"
                  hide-details
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" class="pb-4">
                <v-text-field
                  :model-value="formatDate(incidentData.updatedAt)"
                  label="Updated At"
                  readonly
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-calendar-clock"
                  hide-details
                ></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions class="pa-5">
          <v-spacer></v-spacer>
          <v-btn
            variant="outlined"
            :disabled="!hasChanges || isIncidentUpdateLoading"
            @click="resetChanges"
            size="large"
            class="px-6 text-none"
          >
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            @click="saveChanges"
            :disabled="!hasChanges || isIncidentUpdateLoading"
            :loading="isIncidentUpdateLoading"
            size="large"
            class="px-6 ml-3 text-none"
          >
            Save Changes
          </v-btn>
        </v-card-actions>
      </v-card>
      <SnackBar
        v-model="showSnackbar"
        :variant="isIncidentUpdateError ? 'error' : 'success'"
        :message="
          isIncidentUpdateError
            ? incidentUpdateError?.message || 'Error updating incident.'
            : 'Changes saved successfully!'
        "
        :timeout="3000"
      />
    </div>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUpdateIncident, useGetIncident } from '../services/incident'
import StatusChip from '../components/StatusChip.vue'
import SeverityView from '../components/SeverityView.vue'
import { formatDate } from '../utils/dateTime'
import type { TIncidentStatus } from '../type/incdent'
import { ErrorView, SnackBar, CircularLoading } from '@/components'
import { assignees, statuses } from '../utils/constants'

const route = useRoute()
const router = useRouter()

const statusOptions = ref<TIncidentStatus[]>(statuses)
const assigneeOptions = ref(assignees)

const incidentId = computed(() => route.params.id as string)
// Editable fields
const editableFields = ref({
  status: '' as TIncidentStatus,
  assigneeId: '' as string,
})

const {
  isLoading: isGetIncidentLoading,
  isError: isGetIncidentError,
  data: incidentData,
  error: incidentError,
} = useGetIncident({
  id: incidentId.value,
})

const {
  isPending: isIncidentUpdateLoading,
  isError: isIncidentUpdateError,
  error: incidentUpdateError,
  isSuccess: isIncidentUpdateSuccess,
  mutate,
} = useUpdateIncident(incidentId.value)

const showSnackbar = ref(false)

// Initialize editable fields when incident data loads
watch(
  incidentData,
  (newIncident) => {
    if (newIncident) {
      editableFields.value.status = newIncident.status
      editableFields.value.assigneeId = newIncident.assignee?.id || ''
    }
  },
  { immediate: true },
)

// Show snackbar when update succeeds or fails
watch([isIncidentUpdateSuccess, isIncidentUpdateError], () => {
  if (isIncidentUpdateSuccess.value || isIncidentUpdateError.value) {
    showSnackbar.value = true
  }
})

// Check if there are any changes
const hasChanges = computed(() => {
  if (!incidentData.value) return false
  const statusChanged = editableFields.value.status !== incidentData.value.status
  const assigneeChanged =
    editableFields.value.assigneeId !== (incidentData.value.assignee?.id || '')
  return statusChanged || assigneeChanged
})

// Save changes
const saveChanges = async () => {
  if (!incidentData.value || !hasChanges.value) return

  mutate({
    status: editableFields.value.status,
    assignee: assignees.find((a) => a.id === editableFields.value.assigneeId) || null,
  })
}

// Reset changes
const resetChanges = () => {
  if (incidentData.value) {
    editableFields.value.status = incidentData.value.status
    editableFields.value.assigneeId = incidentData.value.assignee?.id || ''
  }
}

// Go back to incidents list
const goBack = () => {
  router.push({ name: 'home' })
}
</script>
