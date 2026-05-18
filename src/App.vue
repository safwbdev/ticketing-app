<template>
  <v-app theme="ticketDark">
    <AppHeader />
    <v-main>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>
    <AppFooter />
    <CartDrawer />
    <AuthModal />
  </v-app>
</template>

<script setup>
import AppHeader   from '@/components/AppHeader.vue'
import AppFooter   from '@/components/AppFooter.vue'
import CartDrawer  from '@/components/CartDrawer.vue'
import AuthModal   from '@/components/AuthModal.vue'

</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
