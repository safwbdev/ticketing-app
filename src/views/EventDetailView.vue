<template>
  <main style="padding-top: 72px; min-height: 100vh;">
    <template v-if="event">
      <!-- Hero image -->
      <div class="event-detail-hero">
        <v-img
          :src="event.image"
          :alt="event.title"
          cover
          height="480"
          gradient="to bottom, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.95) 100%"
        />
        <div class="back-btn-wrap">
          <v-btn
            icon="mdi-arrow-left"
            variant="tonal"
            color="white"
            size="small"
            rounded="lg"
            @click="$router.back()"
          />
        </div>
      </div>

      <v-container style="max-width: 1200px; position: relative; z-index: 2;" class="mt-n8">
        <v-row>
          <!-- Main content -->
          <v-col cols="12" md="7" lg="8">
            <!-- Tag -->
            <v-chip :color="event.tagColor" size="small" class="mb-4 font-weight-bold">
              {{ event.tag }}
            </v-chip>

            <h1 class="display-font text-h3 font-weight-bold mb-4">{{ event.title }}</h1>

            <!-- Meta -->
            <div class="d-flex flex-wrap gap-4 mb-6 text-body-2" style="opacity: 0.7;">
              <span class="d-flex align-center">
                <v-icon size="16" color="primary" class="mr-2">mdi-calendar</v-icon>
                {{ event.date }} at {{ event.time }}
              </span>
              <span class="d-flex align-center">
                <v-icon size="16" color="primary" class="mr-2">mdi-map-marker</v-icon>
                {{ event.venue }}, {{ event.city }}
              </span>
              <span class="d-flex align-center">
                <v-icon size="16" color="warning" class="mr-2">mdi-star</v-icon>
                {{ event.rating }} rating
              </span>
              <span class="d-flex align-center">
                <v-icon size="16" color="secondary" class="mr-2">mdi-account-group</v-icon>
                {{ event.attending.toLocaleString() }} attending
              </span>
            </div>

            <!-- Availability -->
            <v-card class="glass-card pa-4 mb-8" rounded="xl">
              <div class="d-flex justify-space-between text-body-2 mb-2">
                <span style="opacity:0.6;">Tickets availability</span>
                <span :class="event.soldPercent > 80 ? 'text-error' : 'text-success'" class="font-weight-bold">
                  {{ 100 - event.soldPercent }}% remaining
                </span>
              </div>
              <v-progress-linear
                :model-value="event.soldPercent"
                :color="event.soldPercent > 80 ? 'error' : event.soldPercent > 50 ? 'warning' : 'success'"
                height="8"
                rounded
                bg-color="rgba(255,255,255,0.08)"
              />
            </v-card>

            <!-- About -->
            <h2 class="display-font text-h6 font-weight-bold mb-3">About this Event</h2>
            <p class="text-body-2 mb-3" style="opacity: 0.7; line-height: 1.8;">
              Get ready for an unforgettable night at <strong>{{ event.title }}</strong>. This is your chance to experience world-class entertainment in one of the most iconic venues in {{ event.city }}.
            </p>
            <p class="text-body-2 mb-8" style="opacity: 0.7; line-height: 1.8;">
              Doors open 1 hour before the show. All ages welcome. Strictly no outside food or beverages permitted inside the venue. Please bring a valid photo ID for verification at the gate.
            </p>

            <!-- Venue info -->
            <h2 class="display-font text-h6 font-weight-bold mb-3">Venue</h2>
            <v-card class="glass-card pa-5 mb-8" rounded="xl">
              <div class="d-flex align-center gap-4">
                <div class="venue-icon-wrap">
                  <v-icon color="primary" size="28">mdi-map-marker</v-icon>
                </div>
                <div>
                  <p class="font-weight-bold mb-0">{{ event.venue }}</p>
                  <p class="text-caption" style="opacity: 0.55;">{{ event.city }}, Malaysia</p>
                </div>
              </div>
            </v-card>

            <!-- Tags -->
            <div class="d-flex flex-wrap gap-2">
              <v-chip
                v-for="tag in eventTags"
                :key="tag"
                size="small"
                variant="tonal"
              >{{ tag }}</v-chip>
            </div>
          </v-col>

          <!-- Booking sidebar -->
          <v-col cols="12" md="5" lg="4">
            <v-card class="booking-card" rounded="xl" style="position: sticky; top: 96px;">
              <div class="pa-6">
                <div class="d-flex align-center justify-space-between mb-6">
                  <div>
                    <p class="text-caption mb-1" style="opacity: 0.5;">Starting from</p>
                    <p class="display-font text-h4 font-weight-bold text-primary">{{ event.price }}</p>
                  </div>
                  <v-chip color="surface-variant" size="small">
                    <v-icon start size="12">mdi-account-group</v-icon>
                    {{ event.attending.toLocaleString() }}
                  </v-chip>
                </div>

                <!-- Ticket types -->
                <p class="text-overline mb-3" style="letter-spacing: 0.1em; opacity: 0.5;">Select Ticket Type</p>
                <div class="d-flex flex-column gap-2 mb-5">
                  <v-card
                    v-for="tier in ticketTiers"
                    :key="tier.name"
                    :class="['ticket-tier pa-4', selectedTier?.name === tier.name ? 'tier-selected' : '']"
                    rounded="lg"
                    @click="selectedTier = tier"
                  >
                    <div class="d-flex align-center justify-space-between">
                      <div>
                        <p class="text-body-2 font-weight-bold mb-0">{{ tier.name }}</p>
                        <p class="text-caption mb-0" style="opacity: 0.5;">{{ tier.desc }}</p>
                      </div>
                      <div class="text-right">
                        <p class="text-body-1 font-weight-bold text-primary mb-0">{{ tier.price }}</p>
                        <p class="text-caption mb-0" :style="tier.left < 20 ? 'color: rgb(var(--v-theme-error))' : 'opacity: 0.4'">
                          {{ tier.left }} left
                        </p>
                      </div>
                    </div>
                  </v-card>
                </div>

                <!-- Quantity -->
                <p class="text-overline mb-3" style="letter-spacing: 0.1em; opacity: 0.5;">Quantity</p>
                <div class="d-flex align-center gap-4 mb-6">
                  <v-btn icon="mdi-minus" variant="tonal" rounded :disabled="qty <= 1" @click="qty--" />
                  <span class="display-font text-h5 font-weight-bold">{{ qty }}</span>
                  <v-btn icon="mdi-plus" variant="tonal" rounded :disabled="qty >= 10" @click="qty++" />
                  <span class="text-caption ml-auto" style="opacity:0.4;">Max 10</span>
                </div>

                <!-- Total -->
                <div class="d-flex justify-space-between text-body-2 mb-1" style="opacity: 0.6;">
                  <span>Subtotal ({{ qty }}x)</span>
                  <span>RM {{ (selectedTierPrice * qty).toLocaleString() }}</span>
                </div>
                <div class="d-flex justify-space-between text-body-2 mb-4" style="opacity: 0.6;">
                  <span>Booking fee</span>
                  <span>RM {{ Math.round(selectedTierPrice * qty * 0.03) }}</span>
                </div>

                <v-btn
                  color="primary"
                  size="large"
                  block
                  rounded="lg"
                  class="font-weight-bold mb-3"
                  :disabled="!selectedTier"
                  @click="addToCart"
                >
                  <v-icon start>mdi-ticket-confirmation</v-icon>
                  Add to Cart
                </v-btn>

                <v-btn
                  variant="outlined"
                  size="large"
                  block
                  rounded="lg"
                  class="font-weight-bold save-btn"
                  :color="event && savedStore.isSaved(event.id) ? 'primary' : ''"
                  :style="event && savedStore.isSaved(event.id) ? '' : 'border-color: rgba(255,255,255,0.12);'"
                  @click="event && savedStore.toggle(event)"
                >
                  <v-icon start>{{ event && savedStore.isSaved(event.id) ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
                  {{ event && savedStore.isSaved(event.id) ? 'Saved!' : 'Save Event' }}
                </v-btn>

                <p class="text-center text-caption mt-4" style="opacity: 0.35;">
                  <v-icon size="12">mdi-shield-check</v-icon>
                  Secure booking · Instant confirmation
                </p>
              </div>
            </v-card>
          </v-col>
        </v-row>

        <!-- Related events -->
        <section class="mt-16 mb-8">
          <h2 class="display-font text-h5 font-weight-bold mb-6">You May Also Like</h2>
          <v-row>
            <v-col
              v-for="related in relatedEvents"
              :key="related.id"
              cols="12"
              sm="6"
              md="4"
            >
              <EventCard :event="related" />
            </v-col>
          </v-row>
        </section>
      </v-container>
    </template>

    <!-- Not found -->
    <div v-else class="text-center py-32">
      <v-icon size="80" style="opacity:0.1;" class="mb-4">mdi-calendar-remove</v-icon>
      <h2 class="display-font text-h5 mb-4" style="opacity:0.5;">Event not found</h2>
      <v-btn color="primary" to="/events">Browse Events</v-btn>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { featuredEvents, upcomingHighlight } from '@/data/events'
import { useCartStore, useSavedStore } from '@/stores'
import EventCard from '@/components/EventCard.vue'

const route = useRoute()
const cartStore  = useCartStore()
const savedStore = useSavedStore()

const allEvents = [...featuredEvents, upcomingHighlight]
const event = computed(() => allEvents.find(e => String(e.id) === String(route.params.id)))

const qty = ref(1)
const selectedTier = ref(null)

const ticketTiers = computed(() => event.value ? [
  { name: 'General Admission', desc: 'Standing area access',       price: event.value.price, priceNum: event.value.priceFrom,       left: 148 },
  { name: 'VIP',               desc: 'Reserved seated area + gift', price: `RM ${Math.round(event.value.priceFrom * 1.8)}`, priceNum: Math.round(event.value.priceFrom * 1.8), left: 42  },
  { name: 'VVIP Lounge',       desc: 'Private lounge + meet & greet', price: `RM ${Math.round(event.value.priceFrom * 3.2)}`, priceNum: Math.round(event.value.priceFrom * 3.2), left: 12  },
] : [])

const selectedTierPrice = computed(() => selectedTier.value?.priceNum ?? (event.value?.priceFrom ?? 0))

const relatedEvents = computed(() =>
  featuredEvents.filter(e => String(e.id) !== String(route.params.id)).slice(0, 3)
)

const eventTags = computed(() => event.value
  ? [event.value.category, event.value.city, 'Live Event', '2025', 'Malaysia']
  : []
)

function addToCart() {
  if (!event.value || !selectedTier.value) return
  cartStore.addItem({ ...event.value, price: selectedTier.value.price, priceFrom: selectedTierPrice.value }, qty.value)
}
</script>

<style scoped>
.event-detail-hero {
  position: relative;
  margin-top: -1px;
}
.back-btn-wrap {
  position: absolute;
  top: 24px;
  left: 24px;
  z-index: 5;
}
.venue-icon-wrap {
  width: 52px; height: 52px;
  border-radius: 14px;
  background: rgba(255,61,90,0.1);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.booking-card {
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 24px 60px rgba(0,0,0,0.4);
}
.ticket-tier {
  cursor: pointer;
  background: rgba(255,255,255,0.02) !important;
  border: 1px solid rgba(255,255,255,0.06);
  transition: border-color 150ms ease, background 150ms ease;
}
.ticket-tier:hover {
  border-color: rgba(255,61,90,0.3);
  background: rgba(255,61,90,0.04) !important;
}
.tier-selected {
  border-color: rgb(var(--v-theme-primary)) !important;
  background: rgba(255,61,90,0.08) !important;
}
</style>
