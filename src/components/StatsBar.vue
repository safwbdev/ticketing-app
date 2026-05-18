<template>
  <section class="stats-bar" aria-label="Platform statistics">
    <v-container style="max-width: 1400px;">
      <v-row justify="center">
        <v-col
          v-for="(stat, i) in stats"
          :key="stat.label"
          cols="6"
          sm="3"
          class="text-center py-8"
        >
          <div :class="`fade-up fade-up-delay-${i + 1}`">
            <div class="stat-icon-wrap mb-3 mx-auto">
              <v-icon :color="iconColors[i]" size="22">{{ stat.icon }}</v-icon>
            </div>
            <div class="display-font text-h4 font-weight-bold mb-1">{{ stat.value }}</div>
            <div class="text-caption" style="opacity: 0.55; letter-spacing: 0.06em; text-transform: uppercase;">
              {{ stat.label }}
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { stats } from '@/data/events'

const iconColors = ['primary', 'warning', 'secondary', 'success']
</script>

<style scoped>
.stats-bar {
  position: relative;
  border-top: 1px solid rgba(255,255,255,0.06);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
}

.stat-icon-wrap {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  display: flex; align-items: center; justify-content: center;
}
</style>
