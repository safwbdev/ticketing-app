<template>
  <section class="spotlight-section" aria-label="Event spotlight">
    <v-container style="max-width: 1400px;" class="py-0">
      <v-card class="spotlight-card" rounded="2xl" style="overflow: hidden;">
        <v-img
          :src="upcomingHighlight.image"
          cover
          height="480"
          gradient="to right, rgba(5,5,12,0.97) 0%, rgba(5,5,12,0.75) 50%, rgba(5,5,12,0.15) 100%"
        >
          <div class="spotlight-content d-flex flex-column justify-center h-100 pa-10 pa-md-16">
            <v-chip color="primary" size="small" class="mb-5 align-self-start font-weight-bold">
              <v-icon start size="14">mdi-lightning-bolt</v-icon>
              Spotlight Event
            </v-chip>

            <h2 class="display-font spotlight-title mb-3">
              {{ upcomingHighlight.title }}
            </h2>

            <p class="text-body-1 mb-6" style="opacity: 0.7; max-width: 480px; line-height: 1.7;">
              {{ upcomingHighlight.subtitle }}
            </p>

            <div class="d-flex flex-wrap gap-4 mb-8 text-body-2" style="opacity: 0.75;">
              <span class="d-flex align-center">
                <v-icon size="16" class="mr-2" color="primary">mdi-calendar</v-icon>
                {{ upcomingHighlight.date }}
              </span>
              <span class="d-flex align-center">
                <v-icon size="16" class="mr-2" color="primary">mdi-map-marker</v-icon>
                {{ upcomingHighlight.venue }}, {{ upcomingHighlight.city }}
              </span>
              <span class="d-flex align-center">
                <v-icon size="16" class="mr-2" color="primary">mdi-ticket</v-icon>
                {{ upcomingHighlight.price }}
              </span>
            </div>

            <!-- Availability -->
            <div class="availability-box mb-8" style="max-width: 340px;">
              <div class="d-flex justify-space-between text-caption mb-2">
                <span style="opacity: 0.7;">Availability</span>
                <span class="font-weight-bold text-error">
                  Only {{ upcomingHighlight.spotsLeft }} spots left!
                </span>
              </div>
              <v-progress-linear
                :model-value="(1 - upcomingHighlight.spotsLeft / upcomingHighlight.totalSpots) * 100"
                color="primary"
                height="6"
                rounded
                bg-color="rgba(255,255,255,0.12)"
              />
            </div>

            <div class="d-flex flex-wrap gap-3">
              <v-btn
                color="primary"
                size="large"
                class="font-weight-bold px-8"
                rounded="lg"
                @click="$router.push(`/events/${upcomingHighlight.id}`)"
              >
                <v-icon start>mdi-ticket-confirmation</v-icon>
                Book Now
              </v-btn>
              <v-btn
                variant="outlined"
                size="large"
                class="font-weight-bold px-8"
                rounded="lg"
                style="border-color: rgba(255,255,255,0.25);"
              >
                Learn More
              </v-btn>
            </div>
          </div>
        </v-img>
      </v-card>
    </v-container>
  </section>
</template>

<script setup>
import { upcomingHighlight } from '@/data/events'
</script>

<style scoped>
.spotlight-section {
  padding: 0 0 96px 0;
}

.spotlight-card {
  border: 1px solid rgba(255,255,255,0.07);
  box-shadow: 0 32px 80px rgba(0,0,0,0.5);
}

.spotlight-title {
  font-size: clamp(1.6rem, 3.5vw, 2.75rem);
  font-weight: 800;
  line-height: 1.1;
  max-width: 560px;
}
</style>
