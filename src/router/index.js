import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  // Core
  { path: '/',           name: 'home',         component: HomeView },
  { path: '/events',     name: 'events',        component: () => import('@/views/EventsView.vue') },
  { path: '/events/:id', name: 'event-detail',  component: () => import('@/views/EventDetailView.vue') },
  { path: '/cart',       name: 'cart',          component: () => import('@/views/CartView.vue') },

  // Nav pages
  { path: '/venues',     name: 'venues',        component: () => import('@/views/VenuesView.vue') },
  { path: '/about',      name: 'about',         component: () => import('@/views/AboutView.vue') },

  // Company
  { path: '/careers',    name: 'careers',       component: () => import('@/views/CareersView.vue') },
  { path: '/press',      name: 'press',         component: () => import('@/views/PressView.vue') },
  { path: '/blog',       name: 'blog',          component: () => import('@/views/BlogView.vue') },
  { path: '/partners',   name: 'partners',      component: () => import('@/views/PartnersView.vue') },

  // Saved events
  { path: '/saved',      name: 'saved',         component: () => import('@/views/SavedEventsView.vue') },

  // Checkout
  { path: '/checkout',   name: 'checkout',      component: () => import('@/views/CheckoutView.vue') },

  // Support
  { path: '/help',       name: 'help',          component: () => import('@/views/HelpCenterView.vue') },
  { path: '/contact',    name: 'contact',       component: () => import('@/views/ContactView.vue') },
  { path: '/refunds',    name: 'refunds',       component: () => import('@/views/RefundPolicyView.vue') },
  { path: '/report',     name: 'report',        component: () => import('@/views/ReportIssueView.vue') },

  // Legal — all share LegalView, content driven by route.path
  { path: '/privacy',    name: 'privacy',       component: () => import('@/views/LegalView.vue') },
  { path: '/terms',      name: 'terms',         component: () => import('@/views/LegalView.vue') },
  { path: '/cookies',    name: 'cookies',       component: () => import('@/views/LegalView.vue') },

  // 404
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0, behavior: 'smooth' }),
})
