<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Page Hero -->
    <section class="venues-hero">
      <div class="venues-hero-bg" />
      <v-container style="max-width: 1400px; position: relative; z-index: 1;" class="py-16 py-md-20">
        <v-row justify="center" class="text-center">
          <v-col cols="12" md="8" lg="6">
            <p class="text-overline text-primary mb-2 " style="letter-spacing: 0.14em;">340+ Partner Venues</p>
            <h1 class="display-font venues-headline mb-4">
              Every Stage.<br />
              <span class="gradient-text">Every City.</span>
            </h1>
            <p class="text-body-1 mb-8" style="opacity: 0.65; line-height: 1.75; max-width: 480px; margin: 0 auto 2rem;">
              From intimate jazz clubs to 20,000-seat arenas — explore the best event spaces Malaysia has to offer.
            </p>

            <!-- Search -->
            <div class="venue-search-wrap ">
              <v-text-field
                v-model="searchQuery"
                placeholder="Search venue name or city…"
                prepend-inner-icon="mdi-magnify"
                variant="solo"
                hide-details
                rounded="xl"
                density="comfortable"
                bg-color="surface"
                style="max-width: 500px; margin: 0 auto;"
              />
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Filter bar -->
    <div class="filter-strip">
      <v-container style="max-width: 1400px;">
        <div class="d-flex align-center gap-3 overflow-x-auto py-1" style="scrollbar-width: none;">
          <span class="text-caption text-uppercase font-weight-bold mr-1" style="opacity: 0.4; white-space: nowrap; letter-spacing: 0.1em;">Type:</span>
          <v-chip-group v-model="activeType" mandatory selected-class="text-primary">
            <v-chip
              v-for="t in venueTypes"
              :key="t"
              :value="t"
              size="small"
              variant="tonal"
              filter
              style="white-space: nowrap;"
            >
              {{ t }}
            </v-chip>
          </v-chip-group>

          <v-divider vertical class="mx-2" style="height: 20px; align-self: center;" />

          <span class="text-caption text-uppercase font-weight-bold mr-1" style="opacity: 0.4; white-space: nowrap; letter-spacing: 0.1em;">City:</span>
          <v-chip-group v-model="activeCity" mandatory selected-class="text-secondary">
            <v-chip
              v-for="c in cities"
              :key="c"
              :value="c"
              size="small"
              variant="tonal"
              filter
              style="white-space: nowrap;"
            >
              {{ c }}
            </v-chip>
          </v-chip-group>
        </div>
      </v-container>
    </div>

    <!-- Venues Grid -->
    <v-container style="max-width: 1400px;" class="py-10">
      <p class="text-caption mb-6" style="opacity: 0.4;">
        Showing {{ filteredVenues.length }} venue{{ filteredVenues.length !== 1 ? 's' : '' }}
      </p>

      <v-row>
        <v-col
          v-for="(venue, i) in filteredVenues"
          :key="venue.id"
          cols="12"
          sm="6"
          lg="4"
          :class="`-delay-${Math.min(i + 1, 4)}`"
        >
          <v-card
            class="venue-card"
            rounded="xl"
            :style="`--v-accent: ${venue.accentColor};`"
            @click="openVenue(venue)"
          >
            <!-- Image -->
            <div class="venue-img-wrap">
              <v-img
                :src="venue.image"
                :alt="venue.name"
                cover
                height="220"
                class="venue-img"
                gradient="to bottom, transparent 40%, rgba(10,10,15,0.9) 100%"
              />
              <div class="venue-type-badge">
                <v-icon size="12" class="mr-1">{{ venue.typeIcon }}</v-icon>
                {{ venue.type }}
              </div>
            </div>

            <!-- Body -->
            <div class="pa-5">
              <div class="d-flex align-start justify-space-between mb-1">
                <h3 class="display-font text-body-1 font-weight-bold venue-name">{{ venue.name }}</h3>
                <div class="d-flex align-center gap-1 ml-2 flex-shrink-0">
                  <v-icon size="13" color="warning">mdi-star</v-icon>
                  <span class="text-caption font-weight-bold">{{ venue.rating }}</span>
                </div>
              </div>

              <p class="text-caption mb-3" style="opacity: 0.5;">
                <v-icon size="12" class="mr-1">mdi-map-marker-outline</v-icon>
                {{ venue.city }} · {{ venue.capacity.toLocaleString() }} cap.
              </p>

              <p class="text-body-2 mb-4 venue-desc" style="opacity: 0.65; line-height: 1.6;">
                {{ venue.description }}
              </p>

              <!-- Amenities -->
              <div class="d-flex flex-wrap gap-1 mb-4">
                <v-chip
                  v-for="a in venue.amenities.slice(0, 3)"
                  :key="a"
                  size="x-small"
                  variant="tonal"
                  :color="venue.accentColor"
                >
                  {{ a }}
                </v-chip>
                <v-chip
                  v-if="venue.amenities.length > 3"
                  size="x-small"
                  variant="tonal"
                >
                  +{{ venue.amenities.length - 3 }} more
                </v-chip>
              </div>

              <div class="d-flex align-center justify-space-between">
                <span class="text-caption font-weight-bold" :style="`color: ${venue.accentColor}`">
                  <v-icon size="12" class="mr-1">mdi-calendar-check</v-icon>
                  {{ venue.upcomingEvents }} upcoming
                </span>
                <v-btn
                  size="x-small"
                  variant="tonal"
                  :color="venue.accentColor"
                  rounded="lg"
                  append-icon="mdi-arrow-right"
                  @click.stop="openVenue(venue)"
                >
                  View Venue
                </v-btn>
              </div>
            </div>

            <!-- Bottom accent line -->
            <div class="venue-accent-line" />
          </v-card>
        </v-col>
      </v-row>

      <!-- Empty state -->
      <div v-if="!filteredVenues.length" class="text-center py-20">
        <v-icon size="80" style="opacity: 0.08;" class="mb-4">mdi-map-marker-off</v-icon>
        <h3 class="display-font text-h5 font-weight-bold mb-2" style="opacity: 0.4;">No venues found</h3>
        <p class="text-body-2 mb-6" style="opacity: 0.3;">Try a different search or filter</p>
        <v-btn color="primary" variant="flat" rounded="lg" @click="resetFilters">Reset Filters</v-btn>
      </div>
    </v-container>

    <!-- CTA: List Your Venue -->
    <section class="list-venue-cta">
      <v-container style="max-width: 1400px;" class="py-16">
        <v-card class="cta-card" rounded="2xl">
          <div class="cta-bg" />
          <v-row align="center" class="pa-8 pa-md-14" style="position: relative; z-index: 1;">
            <v-col cols="12" md="7" class="mb-6 mb-md-0">
              <v-chip color="accent" size="small" class="mb-4 font-weight-bold">
                <v-icon start size="14">mdi-handshake</v-icon> For Venues
              </v-chip>
              <h2 class="display-font text-h4 font-weight-bold mb-3">
                Own a Venue? <span class="gradient-text">Partner with Us.</span>
              </h2>
              <p class="text-body-1" style="opacity: 0.65; max-width: 460px; line-height: 1.75;">
                List your space on TicketVault and reach 2.4 million active event-goers. Zero setup fee, real-time analytics, instant payouts.
              </p>
            </v-col>
            <v-col cols="12" md="5" class="d-flex flex-column flex-sm-row gap-3 justify-md-end">
              <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-8">
                <v-icon start>mdi-plus-circle</v-icon>
                List Your Venue
              </v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color: rgba(255,255,255,0.2);">
                Learn More
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-container>
    </section>

    <!-- Venue Detail Dialog -->
    <v-dialog v-model="dialog" max-width="760" scrollable>
      <v-card v-if="selectedVenue" rounded="xl" style="overflow: hidden;">
        <!-- Image header -->
        <v-img
          :src="selectedVenue.image"
          cover
          height="280"
          gradient="to bottom, transparent 30%, rgba(10,10,15,0.95) 100%"
        >
          <div class="d-flex align-end h-100 pa-6">
            <div class="flex-grow-1">
              <v-chip size="x-small" variant="tonal" :color="selectedVenue.accentColor" class="mb-2 font-weight-bold">
                <v-icon start size="11">{{ selectedVenue.typeIcon }}</v-icon>{{ selectedVenue.type }}
              </v-chip>
              <h2 class="display-font text-h5 font-weight-bold text-white">{{ selectedVenue.name }}</h2>
              <p class="text-caption text-white" style="opacity: 0.7;">{{ selectedVenue.address }}</p>
            </div>
            <v-btn icon="mdi-close" variant="tonal" size="small" @click="dialog = false" />
          </div>
        </v-img>

        <div class="pa-6">
          <!-- Stats row -->
          <v-row class="mb-6">
            <v-col v-for="stat in venueStats(selectedVenue)" :key="stat.label" cols="4" class="text-center">
              <div class="venue-stat-val display-font text-h5 font-weight-bold" :style="`color: ${selectedVenue.accentColor}`">
                {{ stat.value }}
              </div>
              <div class="text-caption" style="opacity: 0.5;">{{ stat.label }}</div>
            </v-col>
          </v-row>

          <p class="text-body-2 mb-6" style="opacity: 0.75; line-height: 1.8;">{{ selectedVenue.description }}</p>

          <!-- Amenities -->
          <h3 class="display-font text-body-1 font-weight-bold mb-3">Amenities</h3>
          <div class="d-flex flex-wrap gap-2 mb-6">
            <v-chip
              v-for="a in selectedVenue.amenities"
              :key="a"
              size="small"
              variant="tonal"
              :color="selectedVenue.accentColor"
              prepend-icon="mdi-check-circle-outline"
            >
              {{ a }}
            </v-chip>
          </div>

          <div class="d-flex gap-3">
            <v-btn
              color="primary"
              size="large"
              rounded="lg"
              class="font-weight-bold flex-grow-1"
              @click="dialog = false; $router.push('/events')"
            >
              <v-icon start>mdi-ticket</v-icon>
              Browse Events Here
            </v-btn>
            <v-btn
              variant="outlined"
              size="large"
              rounded="lg"
              icon="mdi-heart-outline"
              style="border-color: rgba(255,255,255,0.15);"
            />
          </div>
        </div>
      </v-card>
    </v-dialog>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { venues } from '@/data/events'

const searchQuery = ref('')
const activeType  = ref('All')
const activeCity  = ref('All')
const dialog      = ref(false)
const selectedVenue = ref(null)

const venueTypes = ['All', 'Arena', 'Concert Hall', 'Convention', 'Theatre', 'Club Venue', 'Rooftop']
const cities     = ['All', 'Kuala Lumpur', 'Petaling Jaya']

const filteredVenues = computed(() => {
  let list = [...venues]
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(v => v.name.toLowerCase().includes(q) || v.city.toLowerCase().includes(q))
  }
  if (activeType.value !== 'All')  list = list.filter(v => v.type === activeType.value)
  if (activeCity.value !== 'All')  list = list.filter(v => v.city === activeCity.value)
  return list
})

function openVenue(venue) {
  selectedVenue.value = venue
  dialog.value = true
}

function resetFilters() {
  searchQuery.value = ''
  activeType.value  = 'All'
  activeCity.value  = 'All'
}

function venueStats(v) {
  return [
    { value: v.capacity.toLocaleString(), label: 'Capacity'         },
    { value: v.rating,                    label: 'Rating'           },
    { value: v.upcomingEvents,            label: 'Upcoming Events'  },
  ]
}
</script>

<style scoped>
.venues-hero {
  position: relative;
  overflow: hidden;
  padding-top: 16px;
}
.venues-hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 60% at 50% 0%, rgba(0,229,255,0.10) 0%, transparent 70%),
    radial-gradient(ellipse 40% 50% at 80% 80%, rgba(123,97,255,0.08) 0%, transparent 60%);
}
.venues-headline {
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  font-weight: 800;
  line-height: 1.1;
}

.filter-strip {
  border-top: 1px solid rgba(255,255,255,0.05);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  background: rgba(255,255,255,0.02);
  position: sticky;
  top: 72px;
  z-index: 10;
  backdrop-filter: blur(16px);
}

.venue-card {
  cursor: pointer;
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
  overflow: hidden;
  position: relative;
}
.venue-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4) !important;
  border-color: color-mix(in srgb, var(--v-accent) 30%, transparent);
}
.venue-card:hover .venue-img { transform: scale(1.04); }
.venue-card:hover .venue-accent-line { opacity: 1; }

.venue-img-wrap { position: relative; overflow: hidden; }
.venue-img { transition: transform 400ms ease; }

.venue-type-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(10,10,15,0.82);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  display: flex; align-items: center;
  letter-spacing: 0.03em;
}

.venue-name {
  line-height: 1.3;
}
.venue-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.venue-accent-line {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 3px;
  background: var(--v-accent);
  opacity: 0;
  transition: opacity 220ms ease;
}

/* CTA */
.list-venue-cta { padding-bottom: 80px; }
.cta-card {
  position: relative;
  overflow: hidden;
  background: rgb(var(--v-theme-surface-variant)) !important;
  border: 1px solid rgba(255,255,255,0.07);
}
.cta-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 80% at 0% 50%, rgba(255,184,0,0.10) 0%, transparent 60%),
    radial-gradient(ellipse 40% 60% at 100% 30%, rgba(255,61,90,0.08) 0%, transparent 60%);
}
</style>
