<template>
  <main style="padding-top: 72px; min-height: 100vh;">
    <!-- Page Hero -->
    <section class="events-hero">
      <div class="events-hero-bg" />
      <v-container style="max-width: 1400px; position: relative; z-index: 1;" class="py-16">
        <h1 class="display-font text-h3 font-weight-bold mb-2 fade-up">All Events</h1>
        <p class="text-body-1 mb-8 fade-up fade-up-delay-1" style="opacity: 0.6;">
          {{ filteredEvents.length }} events found in {{ selectedCity }}
        </p>

        <!-- Search + filters bar -->
        <v-card class="filter-bar glass-card pa-4 fade-up fade-up-delay-2" rounded="xl">
          <v-row align="center" no-gutters class="gap-3">
            <v-col cols="12" md>
              <v-text-field
                v-model="searchQuery"
                placeholder="Search events, artists, venues…"
                prepend-inner-icon="mdi-magnify"
                variant="solo-filled"
                density="compact"
                hide-details
                rounded="lg"
                bg-color="surface"
                flat
              />
            </v-col>
            <v-col cols="12" sm="6" md="auto" style="min-width: 160px;">
              <v-select
                v-model="selectedCity"
                :items="cities"
                label="City"
                variant="solo-filled"
                density="compact"
                hide-details
                rounded="lg"
                bg-color="surface"
                flat
              />
            </v-col>
            <v-col cols="12" sm="6" md="auto" style="min-width: 180px;">
              <v-select
                v-model="selectedCategory"
                :items="categoryOptions"
                label="Category"
                variant="solo-filled"
                density="compact"
                hide-details
                rounded="lg"
                bg-color="surface"
                flat
              />
            </v-col>
            <v-col cols="12" sm="6" md="auto" style="min-width: 180px;">
              <v-select
                v-model="sortBy"
                :items="sortOptions"
                label="Sort by"
                variant="solo-filled"
                density="compact"
                hide-details
                rounded="lg"
                bg-color="surface"
                flat
              />
            </v-col>
          </v-row>
        </v-card>
      </v-container>
    </section>

    <!-- Events Grid -->
    <v-container style="max-width: 1400px;" class="py-10">
      <!-- Active filters -->
      <div v-if="activeFilters.length" class="d-flex flex-wrap gap-2 mb-6">
        <v-chip
          v-for="f in activeFilters"
          :key="f.key"
          closable
          size="small"
          color="primary"
          variant="tonal"
          @click:close="clearFilter(f.key)"
        >
          {{ f.value }}
        </v-chip>
        <v-btn variant="text" size="x-small" color="error" @click="clearAllFilters">
          Clear all
        </v-btn>
      </div>

      <!-- Results -->
      <v-row v-if="filteredEvents.length">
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

      <!-- Empty state -->
      <div v-else class="text-center py-20">
        <v-icon size="80" style="opacity: 0.1;" class="mb-4">mdi-calendar-search</v-icon>
        <h3 class="display-font text-h5 font-weight-bold mb-2" style="opacity: 0.5;">No events found</h3>
        <p class="text-body-2 mb-6" style="opacity: 0.35;">Try adjusting your search or filters</p>
        <v-btn color="primary" variant="flat" rounded="lg" @click="clearAllFilters">
          Reset Filters
        </v-btn>
      </div>
    </v-container>
  </main>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { featuredEvents, categories } from '@/data/events'
import EventCard from '@/components/EventCard.vue'

const route = useRoute()

const searchQuery      = ref('')
const selectedCity     = ref('All Cities')
const selectedCategory = ref('All')
const sortBy           = ref('Trending')

function applyQueryParams() {
  if (route.query.q) {
    searchQuery.value = String(route.query.q)
  }
  if (route.query.category) {
    const match = categories.find(c => c.name.toLowerCase() === String(route.query.category).toLowerCase())
    if (match) selectedCategory.value = match.name
  }
  if (route.query.city) {
    const cityMatch = cities.find(c => c.toLowerCase() === String(route.query.city).toLowerCase())
    if (cityMatch) selectedCity.value = cityMatch
  }
}

onMounted(applyQueryParams)

// Re-apply when query changes (e.g. searching again from header while on /events)
watch(() => route.query, applyQueryParams)

const cities          = ['All Cities', 'Kuala Lumpur', 'Petaling Jaya', 'Penang', 'Johor Bahru']
const categoryOptions = ['All', ...categories.map(c => c.name)]
const sortOptions     = ['Trending', 'Date: Soonest', 'Price: Low to High', 'Price: High to Low', 'Rating']

const filteredEvents = computed(() => {
  let list = [...featuredEvents]

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    )
  }

  if (selectedCity.value !== 'All Cities') {
    list = list.filter(e => e.city === selectedCity.value)
  }

  if (selectedCategory.value !== 'All') {
    list = list.filter(e => e.category === selectedCategory.value)
  }

  if (sortBy.value === 'Price: Low to High') {
    list.sort((a, b) => a.priceFrom - b.priceFrom)
  } else if (sortBy.value === 'Price: High to Low') {
    list.sort((a, b) => b.priceFrom - a.priceFrom)
  } else if (sortBy.value === 'Rating') {
    list.sort((a, b) => b.rating - a.rating)
  }

  return list
})

const activeFilters = computed(() => {
  const f = []
  if (selectedCity.value !== 'All Cities')   f.push({ key: 'city', value: selectedCity.value })
  if (selectedCategory.value !== 'All')       f.push({ key: 'category', value: selectedCategory.value })
  if (searchQuery.value)                      f.push({ key: 'search', value: `"${searchQuery.value}"` })
  return f
})

function clearFilter(key) {
  if (key === 'city')     selectedCity.value = 'All Cities'
  if (key === 'category') selectedCategory.value = 'All'
  if (key === 'search')   searchQuery.value = ''
}

function clearAllFilters() {
  searchQuery.value = ''
  selectedCity.value = 'All Cities'
  selectedCategory.value = 'All'
  sortBy.value = 'Trending'
}
</script>

<style scoped>
.events-hero {
  position: relative;
  background: rgba(255,255,255,0.01);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  overflow: hidden;
}
.events-hero-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 80% at 10% 50%, rgba(255,61,90,0.08) 0%, transparent 60%);
}
.filter-bar {
  border: 1px solid rgba(255,255,255,0.07);
}
</style>
