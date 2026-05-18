import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const drawerOpen = ref(false)

  const count = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
  const total = computed(() => items.value.reduce((sum, i) => sum + i.priceFrom * i.qty, 0))

  function addItem(event, qty = 1) {
    const existing = items.value.find(i => i.id === event.id)
    if (existing) {
      existing.qty += qty
    } else {
      items.value.push({ ...event, qty })
    }
  }

  function removeItem(id) {
    items.value = items.value.filter(i => i.id !== id)
  }

  function clearCart() {
    items.value = []
  }

  return { items, drawerOpen, count, total, addItem, removeItem, clearCart }
})

// Theme store removed - app is always dark mode

export const useAuthStore = defineStore('auth', () => {
  const modalOpen  = ref(false)
  const isLoggedIn = ref(false)
  const user       = ref(null)

  function openModal()  { modalOpen.value = true  }
  function closeModal() { modalOpen.value = false }

  function login(userData) {
    isLoggedIn.value = true
    user.value       = userData
    modalOpen.value  = false
  }

  function logout() {
    isLoggedIn.value = false
    user.value       = null
  }

  return { modalOpen, isLoggedIn, user, openModal, closeModal, login, logout }
})

export const useSavedStore = defineStore('saved', () => {
  const items = ref([])

  const isSaved = (id) => items.value.some(e => e.id === id)

  function toggle(event) {
    const idx = items.value.findIndex(e => e.id === event.id)
    if (idx >= 0) {
      items.value.splice(idx, 1)
    } else {
      items.value.unshift({ ...event, savedAt: new Date().toISOString() })
    }
  }

  function remove(id) {
    items.value = items.value.filter(e => e.id !== id)
  }

  return { items, isSaved, toggle, remove }
})
