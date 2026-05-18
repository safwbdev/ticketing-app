<template>
  <v-navigation-drawer
    v-model="cartStore.drawerOpen"
    location="right"
    temporary
    width="380"
    class="cart-drawer"
  >
    <div class="d-flex flex-column h-100">
      <!-- Header -->
      <div class="cart-header pa-6 d-flex align-center justify-space-between">
        <div class="d-flex align-center gap-2">
          <v-icon color="primary">mdi-shopping-outline</v-icon>
          <span class="display-font text-h6 font-weight-bold">Your Cart</span>
          <v-chip color="primary" size="x-small" class="font-weight-bold">
            {{ cartStore.count }}
          </v-chip>
        </div>
        <v-btn icon="mdi-close" variant="text" size="small" @click="cartStore.drawerOpen = false" />
      </div>

      <v-divider style="border-color: rgba(255,255,255,0.06);" />

      <!-- Empty state -->
      <div v-if="cartStore.items.length === 0" class="empty-cart d-flex flex-column align-center justify-center flex-grow-1 pa-8 text-center">
        <v-icon size="72" style="opacity: 0.15;" class="mb-4">mdi-ticket-outline</v-icon>
        <p class="display-font text-h6 font-weight-bold mb-2" style="opacity: 0.5;">No tickets yet</p>
        <p class="text-body-2 mb-6" style="opacity: 0.35;">Browse events and add tickets to your cart</p>
        <v-btn color="primary" variant="flat" rounded="lg" @click="cartStore.drawerOpen = false; $router.push('/events')">
          Explore Events
        </v-btn>
      </div>

      <!-- Cart items -->
      <div v-else class="cart-items flex-grow-1 overflow-y-auto pa-4">
        <v-card
          v-for="item in cartStore.items"
          :key="item.id"
          class="cart-item mb-3 glass-card"
          rounded="xl"
        >
          <div class="d-flex pa-3 gap-3">
            <v-img
              :src="item.image"
              :alt="item.title"
              cover
              width="72"
              height="72"
              rounded="lg"
              class="flex-shrink-0"
            />
            <div class="flex-grow-1 min-width-0">
              <p class="text-body-2 font-weight-bold mb-1 cart-item-title">{{ item.title }}</p>
              <p class="text-caption mb-2" style="opacity: 0.5;">{{ item.date }} · {{ item.venue }}</p>
              <div class="d-flex align-center justify-space-between">
                <!-- Qty controls -->
                <div class="d-flex align-center qty-controls">
                  <v-btn icon="mdi-minus" size="x-small" variant="tonal" rounded @click="decrement(item)" />
                  <span class="text-body-2 font-weight-bold px-3">{{ item.qty }}</span>
                  <v-btn icon="mdi-plus" size="x-small" variant="tonal" rounded @click="item.qty++" />
                </div>
                <span class="text-body-2 font-weight-bold text-primary">
                  RM {{ (item.priceFrom * item.qty).toLocaleString() }}
                </span>
              </div>
            </div>
            <v-btn
              icon="mdi-trash-can-outline"
              size="x-small"
              variant="text"
              color="error"
              class="flex-shrink-0 align-self-start"
              @click="cartStore.removeItem(item.id)"
            />
          </div>
        </v-card>
      </div>

      <!-- Footer -->
      <div v-if="cartStore.items.length > 0" class="cart-footer pa-5">
        <v-divider class="mb-4" style="border-color: rgba(255,255,255,0.06);" />

        <!-- Promo code -->
        <v-text-field
          v-model="promoCode"
          placeholder="Promo code"
          variant="outlined"
          density="compact"
          rounded="lg"
          hide-details
          class="mb-4"
          append-inner-icon="mdi-tag-outline"
        />

        <!-- Summary -->
        <div class="d-flex justify-space-between text-body-2 mb-2" style="opacity: 0.6;">
          <span>Subtotal</span>
          <span>RM {{ cartStore.total.toLocaleString() }}</span>
        </div>
        <div class="d-flex justify-space-between text-body-2 mb-2" style="opacity: 0.6;">
          <span>Booking fee</span>
          <span>RM {{ Math.round(cartStore.total * 0.03) }}</span>
        </div>
        <div class="d-flex justify-space-between text-body-1 font-weight-bold mb-5 mt-3">
          <span>Total</span>
          <span class="text-primary">RM {{ Math.round(cartStore.total * 1.03).toLocaleString() }}</span>
        </div>

        <v-btn
          color="primary"
          size="large"
          block
          rounded="lg"
          class="font-weight-bold"
          @click="checkout"
        >
          <v-icon start>mdi-lock-outline</v-icon>
          Secure Checkout
        </v-btn>

        <p class="text-center text-caption mt-3" style="opacity: 0.4;">
          <v-icon size="12">mdi-shield-check</v-icon>
          SSL encrypted · 100% secure payment
        </p>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores'

const cartStore = useCartStore()
const router    = useRouter()
const promoCode = ref('')

function decrement(item) {
  if (item.qty > 1) {
    item.qty--
  } else {
    cartStore.removeItem(item.id)
  }
}

function checkout() {
  cartStore.drawerOpen = false
  router.push('/checkout')
}
</script>

<style scoped>
.cart-drawer :deep(.v-navigation-drawer__content) {
  display: flex;
  flex-direction: column;
}

.cart-header {
  background: rgba(255,255,255,0.02);
}

.cart-item-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.35;
}

.qty-controls {
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 2px;
}

.cart-footer {
  background: rgba(0,0,0,0.2);
}
</style>
