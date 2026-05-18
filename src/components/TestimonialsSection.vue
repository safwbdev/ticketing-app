<template>
  <section class="section-padding" aria-label="Testimonials">
    <v-container style="max-width: 1400px;">
      <v-row justify="center" class="mb-12">
        <v-col cols="12" md="6" class="text-center">
          <p class="text-overline text-primary mb-2" style="letter-spacing: 0.12em;">Testimonials</p>
          <h2 class="display-font text-h4 font-weight-bold">
            Loved by <span class="gradient-text-cool">2.4 Million</span> People
          </h2>
        </v-col>
      </v-row>

      <v-row justify="center">
        <v-col
          v-for="(t, i) in testimonials"
          :key="t.name"
          cols="12"
          md="4"
          :class="`fade-up fade-up-delay-${i + 1}`"
        >
          <v-card class="testimonial-card glass-card h-100 pa-6" rounded="xl">
            <!-- Stars -->
            <div class="d-flex mb-4">
              <v-icon
                v-for="n in t.rating"
                :key="n"
                color="warning"
                size="16"
              >mdi-star</v-icon>
            </div>

            <!-- Quote -->
            <p class="text-body-2 mb-6" style="line-height: 1.75; opacity: 0.8; font-style: italic;">
              "{{ t.text }}"
            </p>

            <!-- Author -->
            <div class="d-flex align-center gap-3">
              <v-avatar size="44" class="testimonial-avatar">
                <v-img :src="t.avatar" :alt="t.name" />
              </v-avatar>
              <div>
                <p class="font-weight-bold text-body-2 mb-0">{{ t.name }}</p>
                <p class="text-caption mb-0" style="opacity: 0.5;">{{ t.role }}</p>
              </div>
            </div>

            <!-- Decorative quote mark -->
            <div class="quote-mark display-font">"</div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { testimonials } from '@/data/events'
</script>

<style scoped>
.testimonial-card {
  position: relative;
  overflow: hidden;
  transition: transform 220ms ease, box-shadow 220ms ease;
}

.testimonial-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 60px rgba(0,0,0,0.3) !important;
}

.testimonial-avatar {
  border: 2px solid rgba(255, 61, 90, 0.4);
}

.quote-mark {
  position: absolute;
  top: -10px;
  right: 16px;
  font-size: 8rem;
  line-height: 1;
  opacity: 0.04;
  color: rgb(var(--v-theme-primary));
  pointer-events: none;
  user-select: none;
}
</style>
