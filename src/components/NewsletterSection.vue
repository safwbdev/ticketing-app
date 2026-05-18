<template>
  <section class="newsletter-section section-padding" aria-label="Newsletter signup">
    <v-container style="max-width: 1400px;">
      <v-card class="newsletter-card glow-border" rounded="2xl" style="overflow: hidden;">
        <div class="newsletter-bg" />
        <v-row align="center" class="pa-8 pa-md-12" style="position: relative; z-index: 1;">
          <v-col cols="12" md="6" class="mb-6 mb-md-0">
            <v-chip color="primary" size="small" class="mb-4 font-weight-bold">
              <v-icon start size="14">mdi-bell-ring</v-icon>
              Stay in the Loop
            </v-chip>
            <h2 class="display-font text-h4 font-weight-bold mb-3">
              Never Miss a <span class="gradient-text">Drop</span>
            </h2>
            <p class="text-body-1" style="opacity: 0.65; line-height: 1.7; max-width: 420px;">
              Get early access to ticket sales, exclusive presales, and personalised event recommendations straight to your inbox.
            </p>

            <div class="d-flex flex-wrap gap-4 mt-5 text-caption" style="opacity: 0.6;">
              <span class="d-flex align-center">
                <v-icon size="14" color="success" class="mr-1">mdi-check-circle</v-icon>
                No spam, ever
              </span>
              <span class="d-flex align-center">
                <v-icon size="14" color="success" class="mr-1">mdi-check-circle</v-icon>
                Unsubscribe anytime
              </span>
              <span class="d-flex align-center">
                <v-icon size="14" color="success" class="mr-1">mdi-check-circle</v-icon>
                Exclusive presale access
              </span>
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="subscribe-box pa-6" rounded="xl" color="surface">
              <p class="display-font text-body-1 font-weight-bold mb-4">
                Join {{ subscriberCount.toLocaleString() }}+ subscribers
              </p>

              <v-text-field
                v-model="email"
                label="Your email address"
                placeholder="you@example.com"
                type="email"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                hide-details
                class="mb-3"
                :error="emailError"
              />

              <v-select
                v-model="preference"
                :items="preferences"
                label="I'm interested in…"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                hide-details
                class="mb-4"
              />

              <v-btn
                color="primary"
                size="large"
                block
                class="font-weight-bold"
                rounded="lg"
                :loading="loading"
                @click="subscribe"
              >
                <v-icon start>mdi-send</v-icon>
                Subscribe Now
              </v-btn>

              <v-alert
                v-if="success"
                type="success"
                variant="tonal"
                density="compact"
                rounded="lg"
                class="mt-3"
              >
                You're in! Check your inbox for a confirmation.
              </v-alert>
            </v-card>
          </v-col>
        </v-row>
      </v-card>
    </v-container>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const preference = ref(null)
const loading = ref(false)
const success = ref(false)
const emailError = ref(false)
const subscriberCount = ref(24870)

const preferences = ['All Events', 'Music & Concerts', 'Sports', 'Arts & Theatre', 'Conferences', 'Nightlife']

async function subscribe() {
  emailError.value = false
  if (!email.value || !email.value.includes('@')) {
    emailError.value = true
    return
  }
  loading.value = true
  await new Promise(r => setTimeout(r, 1200))
  loading.value = false
  success.value = true
  subscriberCount.value++
}
</script>

<style scoped>
.newsletter-section {
  padding-bottom: 120px;
}

.newsletter-card {
  position: relative;
  overflow: hidden;
  background: rgb(var(--v-theme-surface-variant)) !important;
}

.newsletter-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 50% 80% at 10% 50%, rgba(255, 61, 90, 0.12) 0%, transparent 60%),
    radial-gradient(ellipse 40% 60% at 90% 40%, rgba(123, 97, 255, 0.10) 0%, transparent 60%);
  pointer-events: none;
}

.subscribe-box {
  border: 1px solid rgba(255,255,255,0.06);
}
</style>
