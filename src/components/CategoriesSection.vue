<template>
  <section class="section-padding" aria-label="Event categories">
    <v-container style="max-width: 1400px;">
      <!-- Header -->
      <v-row class="mb-8" align="end">
        <v-col cols="12" sm>
          <p class="text-overline text-primary mb-1" style="letter-spacing: 0.12em;">Browse by</p>
          <h2 class="display-font text-h4 font-weight-bold">What Are You Into?</h2>
        </v-col>
        <v-col cols="12" sm="auto">
          <v-btn
            variant="text"
            color="primary"
            append-icon="mdi-arrow-right"
            :to="'/events'"
          >
            All Categories
          </v-btn>
        </v-col>
      </v-row>

      <!-- Category grid -->
      <v-row>
        <v-col
          v-for="(cat, i) in categories"
          :key="cat.id"
          cols="6"
          sm="4"
          md="3"
          lg="3"
          class="pa-2"
        >
          <v-card
            :class="`category-card fade-up fade-up-delay-${Math.min(i + 1, 5)}`"
            :style="`--cat-color: ${cat.color};`"
            rounded="xl"
            class="glass-card"
            @click="$router.push('/events')"
          >
            <div class="category-inner pa-5">
              <div class="cat-icon-wrap mb-4">
                <v-icon :color="cat.color" size="26">{{ cat.icon }}</v-icon>
              </div>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ cat.name }}</h3>
              <p class="text-caption" style="opacity: 0.5;">{{ cat.count }} events</p>
            </div>
            <div class="cat-glow" />
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { categories } from '@/data/events'
</script>

<style scoped>
.category-card {
  cursor: pointer;
  transition: transform 220ms ease, box-shadow 220ms ease;
  overflow: hidden;
  position: relative;
}

.category-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.3) !important;
}

.category-card:hover .cat-glow {
  opacity: 1;
}

.cat-icon-wrap {
  width: 52px; height: 52px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--cat-color) 12%, transparent);
  display: flex; align-items: center; justify-content: center;
}

.cat-glow {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px; height: 80px;
  border-radius: 50%;
  background: var(--cat-color);
  filter: blur(30px);
  opacity: 0;
  transition: opacity 300ms ease;
}
</style>
