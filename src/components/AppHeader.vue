<template>
  <v-app-bar
    :elevation="scrolled ? 2 : 0"
    :style="headerStyle"
    height="72"
    class="app-header"
  >
    <v-container class="d-flex align-center py-0" style="max-width: 1400px;">

      <!-- Logo -->
      <router-link to="/" class="logo-link d-flex align-center text-decoration-none mr-8">
        <div class="logo-icon mr-2">
          <v-icon color="primary" size="28">mdi-ticket-confirmation</v-icon>
        </div>
        <span class="logo-text display-font">Ticket<span class="text-primary">Vault</span></span>
      </router-link>

      <!-- Desktop Nav -->
      <nav class="d-none d-md-flex align-center gap-1">
        <v-btn
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          variant="text"
          size="small"
          class="nav-btn text-body-2 font-weight-medium"
          :ripple="false"
        >
          {{ link.label }}
        </v-btn>
      </nav>

      <v-spacer />

      <!-- Search bar (desktop) -->
      <v-text-field
        v-model="searchQuery"
        placeholder="Search events…"
        prepend-inner-icon="mdi-magnify"
        variant="solo"
        density="compact"
        hide-details
        rounded="lg"
        class="d-none d-lg-flex search-field mr-4"
        style="max-width: 240px;"
        clearable
        flat
        @keyup.enter="doSearch"
        @click:clear="searchQuery = ''"
      />


      <!-- Cart -->
      <v-btn
        icon
        variant="text"
        size="small"
        class="mr-2 cart-btn"
        @click="cartStore.drawerOpen = true"
      >
        <v-badge
          :content="cartStore.count"
          :model-value="cartStore.count > 0"
          color="primary"
          floating
        >
          <v-icon>mdi-shopping-outline</v-icon>
        </v-badge>
      </v-btn>

      <!-- Saved events shortcut (desktop, signed in) -->
      <v-btn
        v-if="authStore.isLoggedIn"
        icon
        variant="text"
        size="small"
        class="mr-1 d-none d-sm-flex"
        to="/saved"
        aria-label="Saved events"
      >
        <v-badge
          :content="savedStore.items.length"
          :model-value="savedStore.items.length > 0"
          color="primary"
          floating
        >
          <v-icon>mdi-heart-outline</v-icon>
        </v-badge>
      </v-btn>

      <!-- Signed IN state: avatar menu -->
      <v-menu v-if="authStore.isLoggedIn" location="bottom end" :close-on-content-click="false">
        <template #activator="{ props }">
          <v-btn icon v-bind="props" class="d-none d-sm-flex" size="small">
            <v-avatar size="32" style="border: 2px solid rgba(255,61,90,0.5);">
              <v-img src="https://i.pravatar.cc/64?img=47" />
            </v-avatar>
          </v-btn>
        </template>
        <v-card rounded="xl" width="220" class="mt-2" style="border:1px solid rgba(255,255,255,0.08);">
          <div class="pa-4 pb-2">
            <p class="text-body-2 font-weight-bold mb-0">My Account</p>
            <p class="text-caption mb-0" style="opacity:0.45;">{{ authStore.user?.email || 'user@example.com' }}</p>
          </div>
          <v-divider style="border-color:rgba(255,255,255,0.07);" />
          <v-list density="compact" nav class="py-2">
            <v-list-item prepend-icon="mdi-ticket-outline"      title="My Tickets"    rounded="lg" to="/cart" />
            <v-list-item prepend-icon="mdi-heart-outline" title="Saved Events" rounded="lg" to="/saved">
              <template #append>
                <v-chip v-if="savedStore.items.length" color="primary" size="x-small" class="font-weight-bold ml-1">{{ savedStore.items.length }}</v-chip>
              </template>
            </v-list-item>
            <v-list-item prepend-icon="mdi-account-outline"     title="Profile"       rounded="lg" />
            <v-list-item prepend-icon="mdi-cog-outline"         title="Settings"      rounded="lg" />
          </v-list>
          <v-divider style="border-color:rgba(255,255,255,0.07);" />
          <div class="pa-2">
            <v-btn
              variant="text"
              color="error"
              block
              rounded="lg"
              size="small"
              prepend-icon="mdi-logout"
              @click="authStore.logout()"
            >
              Sign Out
            </v-btn>
          </div>
        </v-card>
      </v-menu>

      <!-- Signed OUT state: Sign In button -->
      <v-btn
        v-else
        color="primary"
        variant="flat"
        size="small"
        class="d-none d-sm-flex font-weight-bold"
        style="letter-spacing: 0.02em;"
        @click="authStore.openModal()"
      >
        Sign In
      </v-btn>

      <!-- Mobile hamburger -->
      <v-app-bar-nav-icon
        class="d-flex d-md-none ml-1"
        @click="mobileMenu = !mobileMenu"
      />
    </v-container>
  </v-app-bar>

  <!-- Mobile Nav Drawer -->
  <v-navigation-drawer
    v-model="mobileMenu"
    location="right"
    temporary
    width="280"
  >
    <div class="pa-6">
      <div class="d-flex align-center mb-8">
        <v-icon color="primary" size="24" class="mr-2">mdi-ticket-confirmation</v-icon>
        <span class="display-font text-h6">Ticket<span class="text-primary">Vault</span></span>
      </div>

      <!-- Mobile search -->
      <v-text-field
        v-model="searchQuery"
        placeholder="Search events…"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        density="compact"
        hide-details
        rounded="lg"
        class="mb-6"
        @keyup.enter="doSearch(); mobileMenu = false"
      />

      <v-list nav class="pa-0">
        <v-list-item
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          :prepend-icon="link.icon"
          :title="link.label"
          rounded="lg"
          class="mb-1"
          @click="mobileMenu = false"
        />
      </v-list>

      <v-divider class="my-6" />

      <!-- Signed in mobile state -->
      <template v-if="authStore.isLoggedIn">
        <div class="d-flex align-center gap-3 mb-4">
          <v-avatar size="40" style="border:2px solid rgba(255,61,90,0.4);">
            <v-img src="https://i.pravatar.cc/80?img=47" />
          </v-avatar>
          <div>
            <p class="text-body-2 font-weight-bold mb-0">Welcome back!</p>
            <p class="text-caption mb-0" style="opacity:0.45;">{{ authStore.user?.email || 'user@example.com' }}</p>
          </div>
        </div>
        <v-btn
          variant="outlined"
          color="error"
          block
          rounded="lg"
          class="font-weight-bold"
          prepend-icon="mdi-logout"
          @click="authStore.logout(); mobileMenu = false"
        >
          Sign Out
        </v-btn>
      </template>

      <template v-else>
        <v-btn
          color="primary"
          variant="flat"
          block
          rounded="lg"
          class="font-weight-bold mb-3"
          @click="authStore.openModal(); mobileMenu = false"
        >
          <v-icon start>mdi-login</v-icon> Sign In
        </v-btn>
        <v-btn
          variant="outlined"
          block
          rounded="lg"
          class="font-weight-bold"
          style="border-color: rgba(255,255,255,0.15);"
          @click="authStore.openModal(); mobileMenu = false"
        >
          Create Account
        </v-btn>
      </template>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore, useAuthStore, useSavedStore } from '@/stores'

const router     = useRouter()
const cartStore  = useCartStore()
const authStore  = useAuthStore()
const savedStore = useSavedStore()

const mobileMenu  = ref(false)
const searchQuery = ref('')
const scrolled    = ref(false)

const navLinks = [
  { to: '/',       label: 'Home',    icon: 'mdi-home-outline'           },
  { to: '/events', label: 'Events',  icon: 'mdi-calendar-blank-outline'  },
  { to: '/venues', label: 'Venues',  icon: 'mdi-map-marker-outline'     },
  { to: '/about',  label: 'About',   icon: 'mdi-information-outline'    },
]

const headerStyle = computed(() => {
  if (!scrolled.value) {
    return {
      background: 'transparent',
      backdropFilter: 'none',
      borderBottom: 'none',
      transition: 'background 280ms cubic-bezier(0.4, 0, 0.2, 1)',
    }
  }
  return {
    background: 'rgba(12, 12, 18, 0.93)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    transition: 'background 280ms cubic-bezier(0.4, 0, 0.2, 1)',
  }
})

function doSearch() {
  const q = searchQuery.value.trim()
  if (!q) {
    router.push('/events')
    return
  }
  router.push({ path: '/events', query: { q } })
  searchQuery.value = ''
}

function onScroll() { scrolled.value = window.scrollY > 60 }

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.app-header { position: fixed !important; }

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.logo-icon {
  width: 36px; height: 36px;
  border-radius: 10px;
  background: rgba(255, 61, 90, 0.15);
  display: flex; align-items: center; justify-content: center;
}

.nav-btn {
  opacity: 0.75;
  transition: opacity 150ms ease;
  letter-spacing: 0.01em;
}
.nav-btn:hover,
.nav-btn.v-btn--active { opacity: 1; }
.nav-btn.v-btn--active { color: rgb(var(--v-theme-primary)) !important; }

/* Search pill */
.search-field :deep(.v-field) {
  font-family: var(--font-body);
  font-size: 0.875rem;
  background: rgba(255, 255, 255, 0.12) !important;
  border-radius: 10px !important;
  box-shadow: none !important;
}
.search-field :deep(.v-input__control) {
  width: 100%;
}
.search-field :deep(.v-field__outline),
.search-field :deep(.v-field__underline) { display: none !important; }
.search-field :deep(.v-field:hover)     { background: rgba(255,255,255,0.17) !important; }
.search-field :deep(.v-field--focused)  {
  background: rgba(255,255,255,0.20) !important;
  box-shadow: 0 0 0 2px rgba(255,61,90,0.5) !important;
}

.cart-btn { position: relative; }
</style>
