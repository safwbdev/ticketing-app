<template>
  <section class="section-padding features-section" aria-label="Platform features">
    <!-- Background decoration -->
    <div class="features-bg" />

    <v-container style="max-width: 1400px; position: relative; z-index: 1;">
      <!-- Header -->
      <v-row justify="center" class="mb-12">
        <v-col cols="12" md="7" class="text-center">
          <p class="text-overline text-primary mb-2" style="letter-spacing: 0.12em;">Why TicketVault</p>
          <h2 class="display-font text-h4 font-weight-bold mb-4">
            Engineered for the <span class="gradient-text">Perfect Experience</span>
          </h2>
          <p class="text-body-1" style="opacity: 0.6; line-height: 1.75;">
            Every detail is crafted to make discovering and attending live events the best part of your week.
          </p>
        </v-col>
      </v-row>

      <!-- Features grid -->
      <v-row>
        <v-col
          v-for="(feature, i) in features"
          :key="feature.title"
          cols="12"
          sm="6"
          md="4"
          :class="`fade-up fade-up-delay-${Math.min(i + 1, 5)}`"
        >
          <div class="feature-card pa-6 h-100" :style="`--f-color: ${feature.color};`">
            <div class="feature-icon-wrap mb-5">
              <v-icon :color="feature.color" size="28">{{ feature.icon }}</v-icon>
            </div>
            <h3 class="display-font text-h6 font-weight-bold mb-2">{{ feature.title }}</h3>
            <p class="text-body-2" style="opacity: 0.6; line-height: 1.7;">{{ feature.description }}</p>
            <div class="feature-accent" />
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { features } from '@/data/events'
</script>

<style scoped>
.features-section {
  position: relative;
  overflow: hidden;
}

.features-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 50% at 20% 50%, rgba(255, 61, 90, 0.06) 0%, transparent 70%),
    radial-gradient(ellipse 50% 60% at 80% 40%, rgba(0, 229, 255, 0.05) 0%, transparent 70%);
  pointer-events: none;
}

.feature-card {
  position: relative;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 20px;
  background: rgba(255,255,255,0.02);
  overflow: hidden;
  transition: border-color 250ms ease, background 250ms ease, transform 250ms ease;
}

.feature-card:hover {
  border-color: color-mix(in srgb, var(--f-color) 30%, transparent);
  background: color-mix(in srgb, var(--f-color) 4%, rgba(255,255,255,0.02));
  transform: translateY(-4px);
}

.feature-card:hover .feature-accent {
  opacity: 1;
}

.feature-icon-wrap {
  width: 56px; height: 56px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--f-color) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--f-color) 20%, transparent);
  display: flex; align-items: center; justify-content: center;
  transition: transform 250ms ease;
}

.feature-card:hover .feature-icon-wrap {
  transform: scale(1.08);
}

.feature-accent {
  position: absolute;
  bottom: -40px;
  right: -20px;
  width: 100px; height: 100px;
  border-radius: 50%;
  background: var(--f-color);
  filter: blur(40px);
  opacity: 0;
  transition: opacity 300ms ease;
}
</style>
