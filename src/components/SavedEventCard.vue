<template>
  <v-card class="saved-card" rounded="xl" @click="$router.push(`/events/${event.id}`)">

    <!-- Image -->
    <div class="saved-img-wrap">
      <v-img
        :src="event.image"
        :alt="event.title"
        cover
        height="200"
        class="saved-img"
        gradient="to bottom, transparent 40%, rgba(10,10,15,0.88) 100%"
      >
        <template #default>
          <!-- Top row: category + remove -->
          <div class="pa-3 d-flex justify-space-between align-start">
            <div class="cat-pill">
              <v-icon size="11" class="mr-1">{{ event.categoryIcon }}</v-icon>
              {{ event.category }}
            </div>

            <div class="d-flex gap-1">
              <!-- Share -->
              <v-btn
                icon="mdi-share-variant-outline"
                size="x-small"
                variant="tonal"
                rounded="lg"
                class="action-icon-btn"
                @click.stop="share"
              />
              <!-- Remove -->
              <v-btn
                icon="mdi-heart"
                size="x-small"
                color="primary"
                variant="tonal"
                rounded="lg"
                class="action-icon-btn"
                @click.stop="$emit('remove')"
              />
            </div>
          </div>

          <!-- Bottom: availability -->
          <div class="pa-3 pt-0 d-flex align-end justify-space-between">
            <v-chip :color="event.tagColor" size="x-small" class="font-weight-bold">
              {{ event.tag }}
            </v-chip>
            <div class="avail-pill" :class="event.soldPercent > 80 ? 'avail-critical' : ''">
              <span v-if="event.soldPercent > 80">🔥 Almost full</span>
              <span v-else>{{ 100 - event.soldPercent }}% left</span>
            </div>
          </div>
        </template>
      </v-img>
    </div>

    <!-- Body -->
    <div class="pa-4">
      <h3 class="display-font text-body-1 font-weight-bold mb-2 saved-title">{{ event.title }}</h3>

      <div class="d-flex flex-column gap-1 mb-3">
        <span class="d-flex align-center text-caption" style="opacity: 0.6;">
          <v-icon size="12" class="mr-2">mdi-calendar-outline</v-icon>{{ event.date }} · {{ event.time }}
        </span>
        <span class="d-flex align-center text-caption" style="opacity: 0.6;">
          <v-icon size="12" class="mr-2">mdi-map-marker-outline</v-icon>{{ event.venue }}, {{ event.city }}
        </span>
      </div>

      <!-- Progress bar -->
      <v-progress-linear
        :model-value="event.soldPercent"
        :color="event.soldPercent > 80 ? 'error' : event.soldPercent > 50 ? 'warning' : 'success'"
        height="3"
        rounded
        bg-color="rgba(255,255,255,0.07)"
        class="mb-3"
      />

      <!-- Price row + CTA -->
      <div class="d-flex align-center justify-space-between gap-3">
        <div>
          <span class="text-caption" style="opacity: 0.45;">from </span>
          <span class="display-font text-body-1 font-weight-bold text-primary">{{ event.price }}</span>
        </div>
        <v-btn
          color="primary"
          size="small"
          rounded="lg"
          variant="flat"
          class="font-weight-bold"
          @click.stop="$router.push(`/events/${event.id}`)"
        >
          <v-icon start size="14">mdi-ticket-outline</v-icon> Book
        </v-btn>
      </div>

      <!-- Saved timestamp -->
      <p class="text-caption mt-3 mb-0" style="opacity: 0.3;">
        <v-icon size="11" class="mr-1">mdi-clock-outline</v-icon>
        Saved {{ savedAgo }}
      </p>
    </div>

    <!-- Snackbar feedback -->
    <v-snackbar
      v-model="snackbar"
      :timeout="2000"
      location="bottom"
      color="surface-variant"
      rounded="lg"
    >
      <v-icon color="primary" size="16" class="mr-2">mdi-check-circle</v-icon>
      {{ snackbarText }}
    </v-snackbar>
  </v-card>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  event: { type: Object, required: true },
})

const emit = defineEmits(['remove'])

const snackbar     = ref(false)
const snackbarText = ref('')

const savedAgo = computed(() => {
  if (!props.event.savedAt) return 'recently'
  const diff = Date.now() - new Date(props.event.savedAt).getTime()
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  if (mins  < 1)   return 'just now'
  if (mins  < 60)  return `${mins}m ago`
  if (hours < 24)  return `${hours}h ago`
  return `${days}d ago`
})

function share() {
  const url = `${window.location.origin}/events/${props.event.id}`
  if (navigator.share) {
    navigator.share({ title: props.event.title, url })
  } else {
    navigator.clipboard?.writeText(url)
    snackbarText.value = 'Link copied to clipboard!'
    snackbar.value = true
  }
}
</script>

<style scoped>
.saved-card {
  cursor: pointer;
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
  overflow: hidden;
}
.saved-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4) !important;
  border-color: rgba(255,61,90,0.2);
}
.saved-card:hover .saved-img { transform: scale(1.04); }

.saved-img-wrap { position: relative; overflow: hidden; }
.saved-img { transition: transform 400ms ease; }

.cat-pill {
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

.action-icon-btn {
  backdrop-filter: blur(8px);
  background: rgba(10,10,15,0.55) !important;
  transition: transform 180ms ease !important;
}
.action-icon-btn:hover { transform: scale(1.15); }

.avail-pill {
  font-size: 11px;
  font-weight: 700;
  background: rgba(0,230,118,0.15);
  color: #00E676;
  border-radius: 20px;
  padding: 2px 8px;
  border: 1px solid rgba(0,230,118,0.2);
}
.avail-critical {
  background: rgba(255,61,90,0.15);
  color: #FF3D5A;
  border-color: rgba(255,61,90,0.2);
}

.saved-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.35;
}
</style>
