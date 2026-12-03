<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { healthApi, type HealthReport } from '@/api/health.api';
import { toApiError } from '@/api/http';

const report = ref<HealthReport | null>(null);
const loading = ref(false);
const errorMessage = ref<string | null>(null);

const dependencies = computed(() => {
  if (!report.value) return [];
  const all = { ...report.value.info, ...report.value.error };
  return Object.entries(all).map(([name, detail]) => ({ name, ...detail }));
});

async function load(): Promise<void> {
  loading.value = true;
  errorMessage.value = null;
  try {
    report.value = await healthApi.get();
  } catch (error) {
    report.value = null;
    errorMessage.value = toApiError(error).message;
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <v-container class="py-8" max-width="720">
    <div class="d-flex align-center mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold">System status</h1>
        <p class="text-medium-emphasis">Live health of the API and its dependencies.</p>
      </div>
      <v-spacer />
      <v-btn
        color="primary"
        prepend-icon="mdi-refresh"
        :loading="loading"
        data-testid="refresh"
        @click="load"
      >
        Refresh
      </v-btn>
    </div>

    <v-alert v-if="errorMessage" type="error" variant="tonal" class="mb-4" data-testid="error">
      {{ errorMessage }}
    </v-alert>

    <v-card v-else-if="loading && !report">
      <v-skeleton-loader type="list-item-two-line, list-item-two-line" />
    </v-card>

    <v-card v-else-if="report">
      <v-card-item>
        <v-card-title class="d-flex align-center ga-2">
          API
          <v-chip
            :color="report.status === 'ok' ? 'success' : 'error'"
            size="small"
            data-testid="overall-status"
          >
            {{ report.status === 'ok' ? 'Operational' : 'Degraded' }}
          </v-chip>
        </v-card-title>
      </v-card-item>
      <v-divider />
      <v-list lines="one">
        <v-list-item
          v-for="dependency in dependencies"
          :key="dependency.name"
          :title="dependency.name"
          :subtitle="dependency.message"
          class="text-capitalize"
        >
          <template #prepend>
            <v-icon
              :color="dependency.status === 'up' ? 'success' : 'error'"
              :icon="dependency.status === 'up' ? 'mdi-check-circle' : 'mdi-alert-circle'"
            />
          </template>
        </v-list-item>
      </v-list>
    </v-card>
  </v-container>
</template>
