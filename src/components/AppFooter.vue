<template>
  <footer class="app-footer" aria-label="Site footer">
    <v-container style="max-width: 1400px;">
      <v-row class="py-12 pb-6">
        <!-- Brand -->
        <v-col cols="12" md="4" class="mb-8 mb-md-0 pr-md-12">
          <router-link to="/" class="d-flex align-center mb-4 text-decoration-none">
            <div class="footer-logo-icon mr-2">
              <v-icon color="primary" size="24">mdi-ticket-confirmation</v-icon>
            </div>
            <span class="display-font text-h6 font-weight-bold">
              Ticket<span class="text-primary">Vault</span>
            </span>
          </router-link>
          <p class="text-body-2 mb-6" style="opacity: 0.5; line-height: 1.8; max-width: 280px;">
            The smartest way to discover, book, and experience live events across Malaysia and beyond.
          </p>
          <div class="d-flex gap-2">
            <v-btn v-for="s in socials" :key="s.icon" :icon="s.icon" variant="tonal" size="small" color="primary" rounded="lg" :aria-label="s.label" />
          </div>
        </v-col>

        <!-- Discover -->
        <v-col cols="6" sm="4" md="2" class="mb-6 mb-md-0">
          <h4 class="display-font text-body-2 font-weight-bold mb-4" style="letter-spacing:0.04em;">Discover</h4>
          <nav>
            <div v-for="l in discoverLinks" :key="l.label" class="mb-2">
              <router-link :to="l.to" class="footer-link text-body-2">{{ l.label }}</router-link>
            </div>
          </nav>
        </v-col>

        <!-- Company -->
        <v-col cols="6" sm="4" md="2" class="mb-6 mb-md-0">
          <h4 class="display-font text-body-2 font-weight-bold mb-4" style="letter-spacing:0.04em;">Company</h4>
          <nav>
            <div v-for="l in companyLinks" :key="l.label" class="mb-2">
              <router-link :to="l.to" class="footer-link text-body-2">{{ l.label }}</router-link>
            </div>
          </nav>
        </v-col>

        <!-- Support -->
        <v-col cols="6" sm="4" md="2" class="mb-6 mb-md-0">
          <h4 class="display-font text-body-2 font-weight-bold mb-4" style="letter-spacing:0.04em;">Support</h4>
          <nav>
            <div v-for="l in supportLinks" :key="l.label" class="mb-2">
              <router-link :to="l.to" class="footer-link text-body-2">{{ l.label }}</router-link>
            </div>
          </nav>
        </v-col>

        <!-- App -->
        <v-col cols="6" sm="4" md="2">
          <h4 class="display-font text-body-2 font-weight-bold mb-4" style="letter-spacing:0.04em;">Get the App</h4>
          <div class="d-flex flex-column gap-2 mb-5">
            <v-btn v-for="store in appStores" :key="store.label" variant="outlined" size="small" rounded="lg" :prepend-icon="store.icon" style="border-color:rgba(255,255,255,0.12);justify-content:flex-start;">
              {{ store.label }}
            </v-btn>
          </div>
          <v-btn color="primary" variant="tonal" size="small" rounded="lg" block to="/events" class="font-weight-medium">
            <v-icon start size="14">mdi-bell-outline</v-icon> Get Alerts
          </v-btn>
        </v-col>
      </v-row>

      <v-divider style="border-color:rgba(255,255,255,0.06);" />

      <v-row align="center" class="py-5">
        <v-col cols="12" sm class="text-center text-sm-left">
          <p class="text-caption mb-0" style="opacity:0.35;">
            © {{ currentYear }} TicketVault Sdn. Bhd. · SSM No. 1234567-X · All rights reserved.
          </p>
        </v-col>
        <v-col cols="12" sm="auto" class="text-center text-sm-right">
          <div class="d-flex justify-center justify-sm-end gap-4">
            <router-link v-for="l in legalLinks" :key="l.label" :to="l.to" class="text-caption footer-link" style="opacity:0.38;">
              {{ l.label }}
            </router-link>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()

const socials = [
  { icon:'mdi-instagram', label:'Instagram' },
  { icon:'mdi-twitter',   label:'Twitter'   },
  { icon:'mdi-facebook',  label:'Facebook'  },
  { icon:'mdi-youtube',   label:'YouTube'   },
]

const discoverLinks = [
  { label:'Music',      to:'/events?category=Music'      },
  { label:'Sports',     to:'/events?category=Sports'     },
  { label:'Arts',       to:'/events?category=Arts'       },
  { label:'Conference', to:'/events?category=Conference' },
  { label:'Nightlife',  to:'/events?category=Nightlife'  },
  { label:'Comedy',     to:'/events?category=Comedy'     },
]

const companyLinks = [
  { label:'About Us',  to:'/about'    },
  { label:'Careers',   to:'/careers'  },
  { label:'Press',     to:'/press'    },
  { label:'Blog',      to:'/blog'     },
  { label:'Partners',  to:'/partners' },
]

const supportLinks = [
  { label:'Help Center',   to:'/help'    },
  { label:'Contact Us',    to:'/contact' },
  { label:'Refund Policy', to:'/refunds' },
  { label:'Report Issue',  to:'/report'  },
]

const legalLinks = [
  { label:'Privacy Policy',   to:'/privacy' },
  { label:'Terms of Service', to:'/terms'   },
  { label:'Cookie Policy',    to:'/cookies' },
]

const appStores = [
  { icon:'mdi-apple',       label:'App Store'   },
  { icon:'mdi-google-play', label:'Google Play' },
]
</script>

<style scoped>
.app-footer {
  background: rgba(0,0,0,0.3);
  border-top: 1px solid rgba(255,255,255,0.05);
}
.footer-logo-icon {
  width:36px; height:36px; border-radius:10px;
  background:rgba(255,61,90,0.12);
  display:flex; align-items:center; justify-content:center;
}
.footer-link {
  color:inherit; text-decoration:none;
  opacity:0.52;
  transition:opacity 150ms ease, color 150ms ease;
  display:inline-block;
}
.footer-link:hover { opacity:1; color:rgb(var(--v-theme-primary)); }
</style>
