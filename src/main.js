import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import router from './router'
import App from './App.vue'
import './assets/main.css'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'ticketDark',
    themes: {
      ticketDark: {
        dark: true,
        colors: {
          background: '#0A0A0F',
          surface: '#12121A',
          'surface-variant': '#1C1C28',
          primary: '#FF3D5A',
          'primary-darken-1': '#CC2040',
          secondary: '#00E5FF',
          'secondary-darken-1': '#00B8CC',
          accent: '#FFB800',
          error: '#FF5252',
          info: '#00E5FF',
          success: '#00E676',
          warning: '#FFB800',
          'on-background': '#F0EEF8',
          'on-surface': '#E8E6F0',
        },
      },
      ticketLight: {
        dark: false,
        colors: {
          background: '#F5F4FA',
          surface: '#FFFFFF',
          'surface-variant': '#EDEAF8',
          primary: '#E8002A',
          'primary-darken-1': '#B5001F',
          secondary: '#0097B2',
          'secondary-darken-1': '#007A90',
          accent: '#E6A000',
          error: '#D32F2F',
          info: '#0097B2',
          success: '#2E7D32',
          warning: '#E6A000',
          'on-background': '#0E0D18',
          'on-surface': '#1A1826',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
      fontFamily: 'Syne',
    },
    VCard: {
      rounded: 'xl',
    },
  },
})

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(vuetify)
app.mount('#app')
