<template>
  <main style="padding-top: 72px; min-height: 100vh;">
    <v-container style="max-width: 1100px;" class="py-12">
      <div class="d-flex align-center gap-3 mb-10">
        <v-btn icon="mdi-arrow-left" variant="text" size="small" @click="$router.back()" />
        <h1 class="display-font text-h4 font-weight-bold">Your Cart</h1>
        <v-chip v-if="cartStore.count" color="primary" size="small" class="font-weight-bold">
          {{ cartStore.count }} items
        </v-chip>
      </div>

      <!-- Empty -->
      <div v-if="!cartStore.items.length" class="text-center py-24">
        <v-icon size="100" style="opacity:0.08;" class="mb-6">mdi-ticket-outline</v-icon>
        <h2 class="display-font text-h5 font-weight-bold mb-2" style="opacity:0.45;">Your cart is empty</h2>
        <p class="text-body-2 mb-8" style="opacity:0.3;">Find something amazing to attend</p>
        <v-btn color="primary" size="large" rounded="lg" to="/events" class="font-weight-bold px-10">
          Browse Events
        </v-btn>
      </div>

      <v-row v-else>
        <!-- Items -->
        <v-col cols="12" md="7">
          <v-card
            v-for="item in cartStore.items"
            :key="item.id"
            class="cart-row mb-4 glass-card"
            rounded="xl"
          >
            <div class="d-flex pa-4 gap-4">
              <v-img
                :src="item.image"
                cover
                width="100"
                height="100"
                rounded="lg"
                class="flex-shrink-0"
              />
              <div class="flex-grow-1">
                <div class="d-flex align-start justify-space-between gap-2 mb-1">
                  <h3 class="display-font text-body-1 font-weight-bold">{{ item.title }}</h3>
                  <v-btn
                    icon="mdi-trash-can-outline"
                    size="x-small"
                    variant="text"
                    color="error"
                    class="flex-shrink-0"
                    @click="cartStore.removeItem(item.id)"
                  />
                </div>
                <p class="text-caption mb-1" style="opacity:0.5;">{{ item.date }} · {{ item.time }}</p>
                <p class="text-caption mb-3" style="opacity:0.5;">
                  <v-icon size="12" class="mr-1">mdi-map-marker</v-icon>{{ item.venue }}, {{ item.city }}
                </p>
                <div class="d-flex align-center justify-space-between">
                  <div class="d-flex align-center qty-row">
                    <v-btn icon="mdi-minus" size="x-small" variant="tonal" rounded @click="decrement(item)" />
                    <span class="text-body-2 font-weight-bold px-4">{{ item.qty }}</span>
                    <v-btn icon="mdi-plus" size="x-small" variant="tonal" rounded @click="item.qty++" />
                  </div>
                  <span class="display-font text-body-1 font-weight-bold text-primary">
                    RM {{ (item.priceFrom * item.qty).toLocaleString() }}
                  </span>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>

        <!-- Summary -->
        <v-col cols="12" md="5">
          <v-card class="summary-card" rounded="xl">
            <div class="pa-6">
              <h2 class="display-font text-h6 font-weight-bold mb-6">Order Summary</h2>

              <v-text-field
                v-model="promoCode"
                placeholder="Promo code"
                variant="outlined"
                density="compact"
                rounded="lg"
                hide-details
                class="mb-5"
                append-inner-icon="mdi-tag-outline"
              />

              <div class="d-flex justify-space-between text-body-2 mb-3" style="opacity:0.6;">
                <span>Subtotal</span>
                <span>RM {{ cartStore.total.toLocaleString() }}</span>
              </div>
              <div class="d-flex justify-space-between text-body-2 mb-3" style="opacity:0.6;">
                <span>Booking fee (3%)</span>
                <span>RM {{ Math.round(cartStore.total * 0.03) }}</span>
              </div>
              <div class="d-flex justify-space-between text-body-2 mb-3" style="opacity:0.6;">
                <span>SST (6%)</span>
                <span>RM {{ Math.round(cartStore.total * 0.06) }}</span>
              </div>

              <v-divider class="my-4" style="border-color:rgba(255,255,255,0.08);" />

              <div class="d-flex justify-space-between text-body-1 font-weight-bold mb-6">
                <span>Total</span>
                <span class="text-primary display-font text-h6">
                  RM {{ Math.round(cartStore.total * 1.09).toLocaleString() }}
                </span>
              </div>

              <v-btn
                color="primary"
                size="x-large"
                block
                rounded="lg"
                class="font-weight-bold mb-3"
                @click="checkout"
              >
                <v-icon start>mdi-lock-outline</v-icon>
                Proceed to Checkout
              </v-btn>

              <v-btn
                variant="text"
                block
                rounded="lg"
                to="/events"
                class="font-weight-medium"
                style="opacity:0.5;"
              >
                Continue Browsing
              </v-btn>

              <div class="d-flex justify-center gap-3 mt-5">
                <v-icon v-for="pay in payIcons" :key="pay" size="20" style="opacity:0.3;">{{ pay }}</v-icon>
              </div>
              <p class="text-center text-caption mt-2" style="opacity:0.3;">
                Secure payment · SSL encrypted
              </p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores'

const cartStore = useCartStore()
const router    = useRouter()
const promoCode = ref('')

const payIcons = ['mdi-credit-card-outline', 'mdi-bank-outline', 'mdi-qrcode', 'mdi-cash']

function decrement(item) {
  if (item.qty > 1) item.qty--
  else cartStore.removeItem(item.id)
}

function checkout() {
  router.push('/checkout')
}
</script>

<style scoped>
.cart-row {
  border: 1px solid rgba(255,255,255,0.05);
  transition: border-color 150ms ease;
}
.cart-row:hover {
  border-color: rgba(255,255,255,0.1);
}
.qty-row {
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 2px 4px;
}
.summary-card {
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 16px 40px rgba(0,0,0,0.3);
  position: sticky;
  top: 96px;
}
</style>
