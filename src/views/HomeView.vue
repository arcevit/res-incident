<script setup lang="ts">
import IncidentsView from '@/features/incidents/pages/IncidentsView.vue'
</script>

<template>
  <main>
    <v-row class="mb-6">
      <v-col>
        <h1 class="text-h4 font-weight-bold mb-2">Incident Management</h1>
        <p class="text-body-1 text-medium-emphasis">View and manage all incidents</p>
      </v-col>
    </v-row>
    <IncidentsView />
  </main>
</template>
