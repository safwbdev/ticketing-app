<template>
  <section class="section-padding" aria-label="Featured events">
    <v-container style="max-width: 1400px;">
      <!-- Header -->
      <v-row class="mb-8" align="end">
        <v-col cols="12" sm>
          <p class="text-overline text-primary mb-1" style="letter-spacing: 0.12em;">Don't Miss Out</p>
          <h2 class="display-font text-h4 font-weight-bold">Featured Events</h2>
        </v-col>
        <v-col cols="12" sm="auto" class="d-flex align-center gap-2">
          <!-- Filter chips -->
          <v-chip-group v-model="activeFilter" mandatory selected-class="text-primary">
            <v-chip
              v-for="f in filters"
              :key="f"
              :value="f"
              size="small"
              variant="tonal"
              filter
            >
              {{ f }}
            </v-chip>
          </v-chip-group>
        </v-col>
        <v-col cols="12" sm="auto">
          <v-btn variant="text" color="primary" append-icon="mdi-arrow-right" to="/events">
            View All
          </v-btn>
        </v-col>
      </v-row>

      <!-- Event grid -->
      <v-row>
        <v-col
          v-for="(event, i) in filteredEvents"
          :key="event.id"
          cols="12"
          sm="6"
          lg="4"
          :class="`fade-up fade-up-delay-${Math.min(i + 1, 4)}`"
        >
          <EventCard :event="event" />
        </v-col>
      </v-row>

      <!-- Load more -->
      <div class="text-center mt-10">
        <v-btn
          variant="outlined"
          color="primary"
          size="large"
          rounded="lg"
          class="font-weight-bold px-10"
          to="/events"
        >
          Explore All Events
        </v-btn>
      </div>
    </v-container>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { featuredEvents } from '@/data/events'
import EventCard from '@/components/EventCard.vue'

const filters = ['All', 'Music', 'Sports', 'Conference', 'Nightlife', 'Comedy']
const activeFilter = ref('All')

const filteredEvents = computed(() => {
  if (activeFilter.value === 'All') return featuredEvents
  return featuredEvents.filter(e => e.category === activeFilter.value)
})
</script>
