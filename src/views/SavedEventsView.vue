<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Hero / Header -->
    <section class="saved-hero" style="position: relative; overflow: hidden;">
      <div class="saved-hero-bg" />
      <v-container style="max-width: 1400px; position: relative; z-index: 1;" class="py-14">
        <div class="d-flex align-center gap-3 flex-wrap">
          <div class="saved-icon-wrap">
            <v-icon color="primary" size="24">mdi-heart</v-icon>
          </div>
          <div class="flex-grow-1">
            <h1 class="display-font text-h4 font-weight-bold mb-0">Saved Events</h1>
            <p class="text-body-2 mb-0 mt-1" style="opacity: 0.5;">
              {{ savedStore.items.length }}
              event{{ savedStore.items.length !== 1 ? 's' : '' }} saved
            </p>
          </div>

          <!-- Actions (when items exist) -->
          <div v-if="savedStore.items.length" class="d-flex gap-2 flex-wrap">
            <v-btn
              variant="outlined"
              size="small"
              rounded="lg"
              style="border-color: rgba(255,255,255,0.15);"
              prepend-icon="mdi-sort"
              @click="sortMenu = !sortMenu"
            >
              Sort: {{ sortLabel }}
            </v-btn>
            <v-btn
              variant="outlined"
              color="error"
              size="small"
              rounded="lg"
              prepend-icon="mdi-heart-broken"
              @click="confirmClear = true"
            >
              Clear All
            </v-btn>
          </div>
        </div>
      </v-container>
    </section>

    <v-container style="max-width: 1400px;" class="py-10">

      <!-- Empty state -->
      <div v-if="!savedStore.items.length" class="empty-saved text-center py-24 fade-up">
        <div class="empty-heart-wrap mx-auto mb-6">
          <v-icon size="52" color="primary" style="opacity: 0.3;">mdi-heart-outline</v-icon>
        </div>
        <h2 class="display-font text-h5 font-weight-bold mb-3" style="opacity: 0.5;">No saved events yet</h2>
        <p class="text-body-1 mb-8" style="opacity: 0.35; max-width: 380px; margin: 0 auto 2rem; line-height: 1.75;">
          Tap the heart icon on any event to save it here for later.
        </p>
        <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-10" to="/events">
          <v-icon start>mdi-compass-outline</v-icon> Discover Events
        </v-btn>
      </div>

      <!-- Saved events grid -->
      <template v-else>

        <!-- Sort menu -->
        <v-slide-y-transition>
          <v-card v-if="sortMenu" class="glass-card pa-3 mb-6 d-flex flex-wrap gap-2" rounded="xl"
            style="border: 1px solid rgba(255,255,255,0.08);">
            <v-btn
              v-for="s in sortOptions"
              :key="s.value"
              :variant="sortBy === s.value ? 'flat' : 'text'"
              :color="sortBy === s.value ? 'primary' : ''"
              size="small"
              rounded="lg"
              @click="sortBy = s.value; sortMenu = false"
            >
              {{ s.label }}
            </v-btn>
          </v-card>
        </v-slide-y-transition>

        <!-- Upcoming vs Past split -->
        <template v-if="upcomingEvents.length">
          <p class="text-overline font-weight-bold mb-5" style="opacity: 0.4; letter-spacing: 0.12em;">
            Upcoming ({{ upcomingEvents.length }})
          </p>
          <v-row class="mb-10">
            <v-col
              v-for="(event, i) in upcomingEvents"
              :key="event.id"
              cols="12"
              sm="6"
              lg="4"
              :class="`fade-up fade-up-delay-${Math.min(i+1,4)}`"
            >
              <SavedEventCard :event="event" @remove="savedStore.remove(event.id)" />
            </v-col>
          </v-row>
        </template>

        <!-- No upcoming -->
        <v-alert
          v-if="!upcomingEvents.length && savedStore.items.length"
          type="info"
          variant="tonal"
          density="compact"
          rounded="xl"
          class="mb-8"
        >
          All your saved events have passed. Check out new events below!
        </v-alert>

        <!-- Recommendations strip -->
        <div v-if="recommendations.length" class="mt-4">
          <v-divider class="mb-8" style="border-color: rgba(255,255,255,0.06);" />
          <div class="d-flex align-center justify-space-between mb-6">
            <div>
              <p class="text-overline font-weight-bold mb-1" style="opacity: 0.4; letter-spacing: 0.12em;">You Might Also Like</p>
              <h2 class="display-font text-h5 font-weight-bold">Recommended for You</h2>
            </div>
            <v-btn variant="text" color="primary" append-icon="mdi-arrow-right" to="/events">
              See All
            </v-btn>
          </div>
          <v-row>
            <v-col
              v-for="(event, i) in recommendations"
              :key="event.id"
              cols="12"
              sm="6"
              lg="4"
            >
              <EventCard :event="event" />
            </v-col>
          </v-row>
        </div>
      </template>
    </v-container>

    <!-- Clear all confirmation dialog -->
    <v-dialog v-model="confirmClear" max-width="400">
      <v-card rounded="xl" style="border: 1px solid rgba(255,255,255,0.08);">
        <div class="pa-6 text-center">
          <v-icon color="error" size="40" class="mb-4">mdi-heart-broken</v-icon>
          <h3 class="display-font text-h6 font-weight-bold mb-2">Clear All Saved Events?</h3>
          <p class="text-body-2 mb-6" style="opacity: 0.6; line-height: 1.7;">
            This will remove all {{ savedStore.items.length }} saved events. This can't be undone.
          </p>
          <div class="d-flex gap-3">
            <v-btn variant="outlined" rounded="lg" class="flex-grow-1" style="border-color: rgba(255,255,255,0.15);" @click="confirmClear = false">
              Cancel
            </v-btn>
            <v-btn color="error" variant="flat" rounded="lg" class="flex-grow-1 font-weight-bold" @click="clearAll">
              Clear All
            </v-btn>
          </div>
        </div>
      </v-card>
    </v-dialog>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSavedStore } from '@/stores'
import { featuredEvents } from '@/data/events'
import EventCard from '@/components/EventCard.vue'
import SavedEventCard from '@/components/SavedEventCard.vue'

const savedStore = useSavedStore()

const sortMenu    = ref(false)
const sortBy      = ref('savedAt')
const confirmClear = ref(false)

const sortOptions = [
  { value: 'savedAt',  label: 'Recently Saved'   },
  { value: 'date',     label: 'Event Date'        },
  { value: 'price',    label: 'Price: Low to High'},
  { value: 'name',     label: 'Name A–Z'          },
]

const sortLabel = computed(() => sortOptions.find(s => s.value === sortBy.value)?.label ?? 'Recently Saved')

const sortedItems = computed(() => {
  const list = [...savedStore.items]
  if (sortBy.value === 'savedAt') return list
  if (sortBy.value === 'price')   return list.sort((a, b) => a.priceFrom - b.priceFrom)
  if (sortBy.value === 'name')    return list.sort((a, b) => a.title.localeCompare(b.title))
  return list
})

// For demo purposes all saved events are treated as upcoming
const upcomingEvents = computed(() => sortedItems.value)

// Recommend events not already saved
const recommendations = computed(() =>
  featuredEvents.filter(e => !savedStore.isSaved(e.id)).slice(0, 3)
)

function clearAll() {
  savedStore.items.splice(0)
  confirmClear.value = false
}
</script>

<style scoped>
.saved-hero {
  border-bottom: 1px solid rgba(255,255,255,0.05);
  background: rgba(255,255,255,0.01);
}
.saved-hero-bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 60% 80% at 10% 50%, rgba(255,61,90,0.07) 0%, transparent 60%);
}
.saved-icon-wrap {
  width: 52px; height: 52px;
  border-radius: 14px;
  background: rgba(255,61,90,0.12);
  border: 1px solid rgba(255,61,90,0.2);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.empty-heart-wrap {
  width: 100px; height: 100px;
  border-radius: 50%;
  background: rgba(255,61,90,0.06);
  border: 2px solid rgba(255,61,90,0.1);
  display: flex; align-items: center; justify-content: center;
}
</style>
