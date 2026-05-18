<template>
  <v-card
    class="event-card"
    rounded="xl"
    @click="$router.push(`/events/${event.id}`)"
  >
    <!-- Image -->
    <div class="event-img-wrap">
      <v-img
        :src="event.image"
        :alt="event.title"
        cover
        height="220"
        class="event-img"
      >
        <template #default>
          <!-- Tag badge + save -->
          <div class="pa-3 d-flex justify-space-between align-start">
            <v-chip
              :color="event.tagColor"
              size="x-small"
              class="font-weight-bold"
              style="letter-spacing: 0.06em;"
            >
              {{ event.tag }}
            </v-chip>
            <v-btn
              :icon="savedStore.isSaved(event.id) ? 'mdi-heart' : 'mdi-heart-outline'"
              :color="savedStore.isSaved(event.id) ? 'primary' : 'white'"
              size="x-small"
              variant="tonal"
              rounded="lg"
              class="save-icon-btn"
              @click.stop="savedStore.toggle(event)"
            />
          </div>

          <!-- Overlay on hover -->
          <div class="hover-overlay d-flex align-center justify-center">
            <v-btn
              color="primary"
              variant="flat"
              rounded="lg"
              class="font-weight-bold"
              @click.stop="cartStore.addItem(event)"
            >
              <v-icon start>mdi-ticket-outline</v-icon>
              Get Tickets
            </v-btn>
          </div>
        </template>
      </v-img>

      <!-- Category pill -->
      <div class="cat-pill">
        <v-icon size="12" class="mr-1">{{ event.categoryIcon }}</v-icon>
        {{ event.category }}
      </div>
    </div>

    <!-- Content -->
    <div class="pa-4">
      <h3 class="display-font text-body-1 font-weight-bold mb-2 event-title">
        {{ event.title }}
      </h3>

      <div class="d-flex align-center text-caption mb-2" style="opacity: 0.65; gap: 10px;">
        <span class="d-flex align-center">
          <v-icon size="12" class="mr-1">mdi-calendar-outline</v-icon>{{ event.date }}
        </span>
        <span class="d-flex align-center">
          <v-icon size="12" class="mr-1">mdi-clock-outline</v-icon>{{ event.time }}
        </span>
      </div>

      <div class="d-flex align-center text-caption mb-3" style="opacity: 0.65;">
        <v-icon size="12" class="mr-1">mdi-map-marker-outline</v-icon>
        {{ event.venue }}, {{ event.city }}
      </div>

      <!-- Availability bar -->
      <v-progress-linear
        :model-value="event.soldPercent"
        :color="event.soldPercent > 80 ? 'error' : event.soldPercent > 50 ? 'warning' : 'success'"
        height="3"
        rounded
        bg-color="rgba(255,255,255,0.08)"
        class="mb-1"
      />
      <p class="text-caption mb-3" style="opacity: 0.5;">{{ event.soldPercent }}% sold</p>

      <!-- Footer row -->
      <div class="d-flex align-center justify-space-between">
        <div>
          <span class="text-caption" style="opacity: 0.5;">From </span>
          <span class="display-font text-body-1 font-weight-bold text-primary">
            {{ event.price }}
          </span>
        </div>

        <div class="d-flex align-center gap-1">
          <v-icon size="14" color="warning">mdi-star</v-icon>
          <span class="text-caption font-weight-medium">{{ event.rating }}</span>
          <span class="text-caption ml-1" style="opacity: 0.45;">
            ({{ (event.attending / 100).toFixed(0) }}k)
          </span>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { useCartStore, useSavedStore } from '@/stores'

const props = defineProps({
  event: { type: Object, required: true },
})

const cartStore  = useCartStore()
const savedStore = useSavedStore()
</script>

<style scoped>
.event-card {
  cursor: pointer;
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
  overflow: hidden;
}

.event-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4) !important;
  border-color: rgba(255,255,255,0.12);
}

.event-img-wrap {
  position: relative;
  overflow: hidden;
}

.event-img {
  transition: transform 400ms ease;
}
.event-card:hover .event-img { transform: scale(1.04); }

.cat-pill {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(10,10,15,0.85);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  display: flex; align-items: center;
}

.hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
  opacity: 0;
  transition: opacity 220ms ease;
}
.event-card:hover .hover-overlay { opacity: 1; }

.event-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.35;
}

.save-icon-btn {
  backdrop-filter: blur(8px);
  background: rgba(10,10,15,0.55) !important;
  transition: transform 200ms ease !important;
}
.save-icon-btn:hover { transform: scale(1.15); }
</style>
