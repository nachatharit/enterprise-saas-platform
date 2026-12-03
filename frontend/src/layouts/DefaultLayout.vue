<script setup lang="ts">
import { useTheme } from 'vuetify';

const theme = useTheme();

function toggleTheme(): void {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark';
}
</script>

<template>
  <v-app>
    <v-app-bar flat border>
      <v-app-bar-title>
        <span class="font-weight-bold">Enterprise</span>
        <span class="text-medium-emphasis">SaaS</span>
      </v-app-bar-title>
      <v-btn
        icon="mdi-theme-light-dark"
        variant="text"
        aria-label="Toggle theme"
        @click="toggleTheme"
      />
    </v-app-bar>
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
