<template>
  <section class="hero-section" aria-label="Hero">
    <!-- Background layers -->
    <div class="hero-bg">
      <div class="hero-gradient-1" />
      <div class="hero-gradient-2" />
      <div class="hero-grid" />
    </div>

    <v-container style="max-width: 1400px; position: relative; z-index: 2;">
      <v-row align="center" class="min-height-hero">
        <!-- Left: Text content -->
        <v-col cols="12" md="6" lg="5" class="py-16">
          <div class="hero-eyebrow fade-up mb-4">
            <span class="pulse-dot mr-2" />
            <span class="text-caption text-uppercase font-weight-bold" style="letter-spacing: 0.12em; color: rgb(var(--v-theme-secondary));">
              Live Events · Kuala Lumpur
            </span>
          </div>

          <h1 class="hero-headline display-font fade-up fade-up-delay-1 mb-4">
            Your <span class="gradient-text">Front Row</span><br />
            Starts Here
          </h1>

          <p class="hero-subtext text-body-1 fade-up fade-up-delay-2 mb-8" style="opacity: 0.7; max-width: 460px; line-height: 1.7;">
            Discover, book, and experience the world's most extraordinary concerts, festivals, sports events and more — in seconds.
          </p>

          <!-- Search box -->
          <div class="hero-search fade-up fade-up-delay-3 mb-8">
            <v-row no-gutters class="search-box rounded-xl overflow-hidden">
              <v-col cols="12" sm>
                <v-text-field
                  v-model="searchQuery"
                  placeholder="Artist, venue or event…"
                  prepend-inner-icon="mdi-magnify"
                  variant="solo"
                  hide-details
                  flat
                  density="comfortable"
                  bg-color="surface"
                  class="search-input"
                  @keyup.enter="doSearch"
                />
              </v-col>
              <v-col cols="12" sm="auto">
                <v-select
                  v-model="selectedCity"
                  :items="cities"
                  prepend-inner-icon="mdi-map-marker-outline"
                  variant="solo"
                  hide-details
                  flat
                  density="comfortable"
                  bg-color="surface"
                  class="search-city"
                  style="min-width: 160px;"
                />
              </v-col>
              <v-col cols="12" sm="auto">
                <v-btn
                  color="primary"
                  height="52"
                  width="100%"
                  class="search-btn font-weight-bold px-6"
                  style="border-radius: 0 12px 12px 0; min-width: 120px;"
                  @click="doSearch"
                >
                  Search
                </v-btn>
              </v-col>
            </v-row>
          </div>

          <!-- Quick categories -->
          <div class="d-flex flex-wrap gap-2 fade-up fade-up-delay-4">
            <v-chip
              v-for="tag in quickTags"
              :key="tag.label"
              :prepend-icon="tag.icon"
              size="small"
              variant="tonal"
              class="quick-tag"
              :color="tag.color"
              clickable
              @click="$router.push('/events')"
            >
              {{ tag.label }}
            </v-chip>
          </div>
        </v-col>

        <!-- Right: Featured cards stack -->
        <v-col cols="12" md="6" lg="7" class="d-none d-md-flex justify-end align-center py-16">
          <div class="cards-stack fade-up fade-up-delay-2" style="position: relative; width: 100%; max-width: 520px;">
            <!-- Background card -->
            <v-card
              class="stack-card-back glass-card"
              style="transform: rotate(-6deg) translateX(-20px);"
            >
              <v-img
                src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=70"
                cover
                height="320"
                gradient="to top, rgba(0,0,0,0.7), transparent"
              />
            </v-card>

            <!-- Middle card -->
            <v-card
              class="stack-card-mid glass-card"
              style="transform: rotate(3deg) translateX(10px);"
            >
              <v-img
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=70"
                cover
                height="320"
                gradient="to top, rgba(0,0,0,0.7), transparent"
              />
            </v-card>

            <!-- Front card -->
            <v-card class="stack-card-front glow-border" style="overflow: hidden;">
              <v-img
                :src="upcomingHighlight.image"
                cover
                height="380"
                gradient="to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%"
              >
                <template #default>
                  <div class="d-flex flex-column justify-end h-100 pa-6">
                    <v-chip color="primary" size="x-small" class="mb-3 align-self-start font-weight-bold">
                      <v-icon start size="12">mdi-fire</v-icon>TRENDING
                    </v-chip>
                    <h3 class="display-font text-h6 font-weight-bold text-white mb-1">
                      {{ upcomingHighlight.title }}
                    </h3>
                    <div class="d-flex align-center text-caption" style="opacity:0.8; gap: 12px;">
                      <span><v-icon size="12" class="mr-1">mdi-calendar</v-icon>{{ upcomingHighlight.date }}</span>
                      <span><v-icon size="12" class="mr-1">mdi-map-marker</v-icon>{{ upcomingHighlight.venue }}</span>
                    </div>

                    <!-- Availability bar -->
                    <div class="mt-4">
                      <div class="d-flex justify-space-between text-caption mb-1" style="opacity:0.7;">
                        <span>{{ upcomingHighlight.spotsLeft }} spots left</span>
                        <span>{{ upcomingHighlight.price }}</span>
                      </div>
                      <v-progress-linear
                        :model-value="(1 - upcomingHighlight.spotsLeft / upcomingHighlight.totalSpots) * 100"
                        color="primary"
                        height="4"
                        rounded
                        bg-color="rgba(255,255,255,0.15)"
                      />
                    </div>
                  </div>
                </template>
              </v-img>
            </v-card>

            <!-- Floating badge -->
            <v-card
              class="float-badge glass-card"
              style="position: absolute; bottom: -16px; left: -24px; z-index: 10;"
              rounded="xl"
            >
              <div class="pa-3 d-flex align-center gap-2">
                <div class="avatar-stack d-flex">
                  <v-avatar v-for="n in 3" :key="n" size="28" :style="`margin-left: ${n>1?'-8px':'0'}`">
                    <v-img :src="`https://i.pravatar.cc/56?img=${n+10}`" />
                  </v-avatar>
                </div>
                <div>
                  <p class="text-caption font-weight-bold mb-0">2.4k+ attending</p>
                  <p class="text-caption mb-0" style="opacity: 0.6;">this weekend</p>
                </div>
              </div>
            </v-card>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <!-- Bottom scroll cue -->
    <div class="scroll-cue fade-up fade-up-delay-5">
      <v-icon size="20" style="animation: bounce 2s infinite;">mdi-chevron-down</v-icon>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { upcomingHighlight } from '@/data/events'

const router      = useRouter()
const searchQuery = ref('')
const selectedCity = ref('Kuala Lumpur')

function doSearch() {
  const query = {}
  if (searchQuery.value.trim()) query.q = searchQuery.value.trim()
  if (selectedCity.value !== 'All Cities') query.city = selectedCity.value
  router.push({ path: '/events', query })
}
const cities = ['Kuala Lumpur', 'Penang', 'Johor Bahru', 'Kota Kinabalu', 'All Cities']

const quickTags = [
  { label: 'Music',      icon: 'mdi-music-note',     color: 'primary' },
  { label: 'Sports',     icon: 'mdi-trophy',         color: 'warning' },
  { label: 'Comedy',     icon: 'mdi-emoticon-happy', color: 'success' },
  { label: 'Conference', icon: 'mdi-laptop',         color: 'info'    },
]
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  padding-top: 72px;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-gradient-1 {
  position: absolute;
  top: -20%;
  left: -10%;
  width: 60%;
  height: 80%;
  background: radial-gradient(ellipse, rgba(255, 61, 90, 0.18) 0%, transparent 70%);
}

.hero-gradient-2 {
  position: absolute;
  top: 20%;
  right: -5%;
  width: 50%;
  height: 70%;
  background: radial-gradient(ellipse, rgba(0, 229, 255, 0.12) 0%, transparent 70%);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent);
}

.min-height-hero {
  min-height: calc(100vh - 72px);
}

.hero-eyebrow {
  display: flex;
  align-items: center;
}

.hero-headline {
  font-size: clamp(2.5rem, 5vw, 4.25rem);
  line-height: 1.08;
  font-weight: 800;
}

.hero-subtext {
  font-size: clamp(0.95rem, 2vw, 1.1rem);
}

.hero-search .search-box {
  border: 1px solid rgba(255,255,255,0.10);
  background: rgba(18, 18, 26, 0.95);
  box-shadow: 0 8px 40px rgba(0,0,0,0.4);
}

.search-btn {
  border-radius: 0 12px 12px 0 !important;
}

.quick-tag {
  transition: transform 150ms ease;
}
.quick-tag:hover { transform: translateY(-2px); }

.cards-stack {
  perspective: 1000px;
}

.stack-card-back,
.stack-card-mid {
  position: absolute;
  inset: 10px;
  border-radius: 20px;
  overflow: hidden;
}

.stack-card-front {
  position: relative;
  border-radius: 20px;
  z-index: 5;
  box-shadow: 0 32px 80px rgba(0,0,0,0.6);
}

.float-badge {
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}

.scroll-cue {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0.4;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}
</style>
