<template>
  <v-app>
    <!-- App Bar -->
    <v-app-bar color="primary" elevation="1" class="px-4">
      <v-app-bar-title>Res - Incident Management</v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn icon="mdi-account" aria-label="Account"></v-btn>
    </v-app-bar>

    <!-- Main Content Area -->
    <v-main>
      <v-container>
        <slot></slot>
      </v-container>
    </v-main>
  </v-app>
</template>
