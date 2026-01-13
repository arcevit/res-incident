<template>
  <v-menu>
    <template v-slot:activator="{ props }">
      <v-btn icon="mdi-dots-vertical" variant="text" v-bind="props"></v-btn>
    </template>

    <v-list>
      <v-list-item v-for="item in items" :key="item.title" :value="item.title">
        <v-list-item-title>{{ item.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
const items = [
  {
    title: 'View Details',
  },
  {
    title: 'Edit Incident',
  },
  {
    title: 'Delete Incident',
  },
]
</script>
