<template>
  <main style="padding-top:72px; min-height:100vh;">

    <!-- Hero / Search -->
    <section class="help-hero" style="position:relative; overflow:hidden;">
      <div class="help-hero-bg" />
      <v-container style="max-width:1400px; position:relative; z-index:1;" class="py-16 py-md-20">
        <v-row justify="center" class="text-center">
          <v-col cols="12" md="7">
            <h1 class="display-font help-headline fade-up mb-3">How can we help?</h1>
            <p class="text-body-1 fade-up fade-up-delay-1 mb-8" style="opacity:0.65; line-height:1.8;">
              Search our help articles, browse by topic, or reach out to our support team.
            </p>
            <v-text-field
              v-model="searchQuery"
              placeholder="Search for an answer…"
              prepend-inner-icon="mdi-magnify"
              :append-inner-icon="searchQuery ? 'mdi-close' : ''"
              variant="solo"
              hide-details
              rounded="xl"
              density="comfortable"
              bg-color="surface"
              class="fade-up fade-up-delay-2 mb-3"
              style="max-width:560px; margin:0 auto;"
              @click:append-inner="searchQuery=''"
            />
            <div class="d-flex justify-center flex-wrap gap-2 fade-up fade-up-delay-3">
              <span class="text-caption" style="opacity:0.4;">Popular:</span>
              <v-chip
                v-for="tag in popularSearches"
                :key="tag"
                size="x-small"
                variant="tonal"
                clickable
                @click="searchQuery=tag"
              >{{ tag }}</v-chip>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <v-container style="max-width:1200px;" class="py-12">

      <!-- Search results -->
      <template v-if="searchQuery">
        <p class="text-body-2 mb-6" style="opacity:0.5;">
          {{ searchResults.length }} result{{ searchResults.length !== 1 ? 's' : '' }} for "<strong>{{ searchQuery }}</strong>"
        </p>
        <v-card
          v-for="result in searchResults"
          :key="result.q"
          class="result-card glass-card mb-3"
          rounded="xl"
          @click="openFaq(result)"
        >
          <div class="d-flex align-center pa-5 gap-4">
            <v-icon :color="result.catColor" size="20" class="flex-shrink-0">{{ result.catIcon }}</v-icon>
            <div class="flex-grow-1">
              <p class="text-body-2 font-weight-bold mb-0">{{ result.q }}</p>
              <p class="text-caption mb-0" style="opacity:0.45;">{{ result.catLabel }}</p>
            </div>
            <v-icon size="16" style="opacity:0.3; flex-shrink:0;">mdi-chevron-right</v-icon>
          </div>
        </v-card>
        <div v-if="!searchResults.length" class="text-center py-12">
          <v-icon size="64" style="opacity:0.1;" class="mb-4">mdi-help-circle-outline</v-icon>
          <p class="display-font text-h6 mb-2" style="opacity:0.4;">No results found</p>
          <p class="text-body-2 mb-6" style="opacity:0.35;">Try different keywords or browse by category below</p>
          <v-btn color="primary" variant="flat" rounded="lg" @click="searchQuery=''">Browse all topics</v-btn>
        </div>
      </template>

      <!-- Category grid -->
      <template v-else>
        <v-row class="mb-12">
          <v-col v-for="(cat, i) in helpCategories" :key="cat.title" cols="12" sm="6" md="4" :class="`fade-up fade-up-delay-${Math.min(i+1,4)}`">
            <v-card
              class="help-cat-card pa-6 h-100"
              :style="`--hc:${cat.color};`"
              rounded="xl"
              @click="activeCategory=cat.title; scrollTo('faqs')"
            >
              <div class="hc-icon-wrap mb-4" :style="`background:${cat.color}18;`">
                <v-icon :color="cat.color" size="26">{{ cat.icon }}</v-icon>
              </div>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ cat.title }}</h3>
              <p class="text-caption mb-3" style="opacity:0.5;">{{ cat.count }} articles</p>
              <p class="text-body-2 mb-0" style="opacity:0.6; line-height:1.65;">{{ cat.desc }}</p>
            </v-card>
          </v-col>
        </v-row>

        <!-- FAQ accordion by category -->
        <div id="faqs">
          <!-- Category tabs -->
          <div class="d-flex flex-wrap gap-2 mb-8">
            <v-chip-group v-model="activeCategory" mandatory selected-class="text-primary">
              <v-chip v-for="cat in helpCategories" :key="cat.title" :value="cat.title" size="small" variant="tonal" filter>{{ cat.title }}</v-chip>
            </v-chip-group>
          </div>

          <h2 class="display-font text-h5 font-weight-bold mb-6">{{ activeCategory }}</h2>

          <v-expansion-panels variant="accordion" class="faq-panels">
            <v-expansion-panel
              v-for="faq in activeFaqs"
              :key="faq.q"
              rounded="xl"
              class="faq-panel mb-2"
              @click="openFaq(faq)"
            >
              <v-expansion-panel-title class="faq-title">
                <span class="text-body-1 font-weight-medium">{{ faq.q }}</span>
              </v-expansion-panel-title>
              <v-expansion-panel-text>
                <p class="text-body-2 mb-0" style="opacity:0.75; line-height:1.85; padding: 4px 0 12px;">{{ faq.a }}</p>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </div>
      </template>
    </v-container>

    <!-- Contact strip -->
    <section class="contact-strip">
      <v-container style="max-width:1200px;" class="py-12">
        <v-row justify="center" class="mb-8">
          <v-col cols="12" class="text-center">
            <h2 class="display-font text-h5 font-weight-bold mb-2">Still need help?</h2>
            <p class="text-body-2" style="opacity:0.55;">Our support team is available every day, 9am–11pm.</p>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-col v-for="ch in contactChannels" :key="ch.title" cols="12" sm="4" class="fade-up">
            <v-card class="contact-ch-card glass-card pa-6 text-center h-100" rounded="xl" :href="ch.href">
              <v-icon :color="ch.color" size="32" class="mb-3">{{ ch.icon }}</v-icon>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ ch.title }}</h3>
              <p class="text-caption mb-2" style="opacity:0.45;">{{ ch.sub }}</p>
              <v-btn :color="ch.color" size="small" variant="tonal" rounded="lg" class="font-weight-bold">{{ ch.cta }}</v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQuery    = ref('')
const activeCategory = ref('Tickets & Booking')

const popularSearches = ['Refund','Resell ticket','Download ticket','QR code','Change name']

const helpCategories = [
  { title:'Tickets & Booking', icon:'mdi-ticket-confirmation', color:'#FF3D5A', count:18, desc:'Buying, managing and downloading your tickets for events.' },
  { title:'Payments & Fees',   icon:'mdi-credit-card-outline', color:'#FFB800', count:12, desc:'Payment methods, fees, billing and invoices.' },
  { title:'Refunds & Cancellations', icon:'mdi-cash-refund', color:'#00E676', count:10, desc:'Cancellation policies, refund timelines and how to request one.' },
  { title:'Account & Profile', icon:'mdi-account-circle-outline', color:'#00E5FF', count:8, desc:'Login, profile settings, notifications and security.' },
  { title:'Events & Venues',   icon:'mdi-map-marker-outline', color:'#7B61FF', count:14, desc:'Finding events, venue info, accessibility and getting there.' },
  { title:'Organisers',        icon:'mdi-calendar-edit-outline', color:'#FF8C42', count:16, desc:'Creating events, managing tickets, payouts and analytics.' },
]

const allFaqs = [
  // Tickets & Booking
  { cat:'Tickets & Booking', catIcon:'mdi-ticket-confirmation', catColor:'#FF3D5A', catLabel:'Tickets & Booking',
    q:'How do I download my ticket?', a:'After purchase, your ticket is available immediately in the TicketVault app under "My Tickets". Tap any ticket to view the QR code. You can also download a PDF from the confirmation email we sent you.' },
  { cat:'Tickets & Booking', catIcon:'mdi-ticket-confirmation', catColor:'#FF3D5A', catLabel:'Tickets & Booking',
    q:'Can I transfer my ticket to someone else?', a:'Yes! Go to My Tickets, select the ticket you want to transfer, and tap "Transfer". Enter the recipient\'s email address. They\'ll receive an email to accept the transfer. Once accepted, the ticket is fully in their name and your copy becomes void.' },
  { cat:'Tickets & Booking', catIcon:'mdi-ticket-confirmation', catColor:'#FF3D5A', catLabel:'Tickets & Booking',
    q:'What happens if I lose my phone before the event?', a:'Your tickets are safely stored in the cloud, not just on your device. Log into your account on any phone or at ticketvault.my/tickets to access them. You can also print a PDF version from your confirmation email.' },
  { cat:'Tickets & Booking', catIcon:'mdi-ticket-confirmation', catColor:'#FF3D5A', catLabel:'Tickets & Booking',
    q:'Can I buy tickets for someone else?', a:'Absolutely. When checking out, you\'ll be asked for the attendee\'s name. Enter the name of the person who will attend. If the event requires ID verification at the door, they should bring ID matching the name on the ticket.' },
  { cat:'Tickets & Booking', catIcon:'mdi-ticket-confirmation', catColor:'#FF3D5A', catLabel:'Tickets & Booking',
    q:'How do I know my booking is confirmed?', a:'You\'ll receive a confirmation email within 2 minutes of purchase. The ticket also appears immediately in your TicketVault app under "My Tickets". If you don\'t see a confirmation after 10 minutes, check your spam folder or contact support.' },

  // Payments & Fees
  { cat:'Payments & Fees', catIcon:'mdi-credit-card-outline', catColor:'#FFB800', catLabel:'Payments & Fees',
    q:'What payment methods do you accept?', a:'We accept Visa, Mastercard, American Express, FPX (online banking), GrabPay, Touch \'n Go eWallet, and bank transfer for orders over RM 500. All payments are processed securely via our PCI-DSS compliant gateway.' },
  { cat:'Payments & Fees', catIcon:'mdi-credit-card-outline', catColor:'#FFB800', catLabel:'Payments & Fees',
    q:'Why is there a booking fee?', a:'TicketVault charges a 3% booking fee per ticket to cover payment processing, fraud prevention, customer support, and platform infrastructure. This fee is always shown transparently before you confirm your purchase — no surprises at checkout.' },
  { cat:'Payments & Fees', catIcon:'mdi-credit-card-outline', catColor:'#FFB800', catLabel:'Payments & Fees',
    q:'Is SST included in the ticket price?', a:'SST (6%) is applied at checkout and shown as a line item in your order summary before you pay. The ticket price listed on event pages is exclusive of SST unless otherwise stated.' },

  // Refunds & Cancellations
  { cat:'Refunds & Cancellations', catIcon:'mdi-cash-refund', catColor:'#00E676', catLabel:'Refunds & Cancellations',
    q:'How do I request a refund?', a:'Go to My Tickets, select the ticket, and tap "Request Refund". If the event\'s refund window is open, you\'ll be guided through the process. Refunds are typically processed within 5–10 business days back to your original payment method.' },
  { cat:'Refunds & Cancellations', catIcon:'mdi-cash-refund', catColor:'#00E676', catLabel:'Refunds & Cancellations',
    q:'What is the refund policy?', a:'Refund eligibility is set by the event organiser. Most events allow refunds up to 7 days before the event date. Some events are non-refundable; this is clearly marked on the event page before purchase. If an event is cancelled by the organiser, you\'re always entitled to a full refund.' },
  { cat:'Refunds & Cancellations', catIcon:'mdi-cash-refund', catColor:'#00E676', catLabel:'Refunds & Cancellations',
    q:'The event I bought tickets for was cancelled. What do I do?', a:'If an organiser cancels an event, we\'ll notify you by email and automatically initiate a full refund — including all fees — within 3 business days. You don\'t need to do anything. If you haven\'t received a refund after 10 business days, please contact our support team.' },

  // Account & Profile
  { cat:'Account & Profile', catIcon:'mdi-account-circle-outline', catColor:'#00E5FF', catLabel:'Account & Profile',
    q:'How do I reset my password?', a:'On the login screen, tap "Forgot Password" and enter your registered email address. You\'ll receive a reset link within 2 minutes. If you don\'t see it, check your spam folder. The link expires after 30 minutes.' },
  { cat:'Account & Profile', catIcon:'mdi-account-circle-outline', catColor:'#00E5FF', catLabel:'Account & Profile',
    q:'How do I turn off email notifications?', a:'Go to Settings → Notifications and toggle off the types of emails you don\'t want. You can choose to receive only transactional emails (confirmations & receipts) or opt out of marketing communications entirely.' },

  // Events & Venues
  { cat:'Events & Venues', catIcon:'mdi-map-marker-outline', catColor:'#7B61FF', catLabel:'Events & Venues',
    q:'How do I find events near me?', a:'On the homepage and Events page, tap the location filter and select your city. You can also enable location permissions on the app to automatically surface events closest to you. Use the category filters to narrow by Music, Sports, Comedy and more.' },
  { cat:'Events & Venues', catIcon:'mdi-map-marker-outline', catColor:'#7B61FF', catLabel:'Events & Venues',
    q:'Is venue information accurate?', a:'All venue details — address, capacity, parking, accessibility — are verified by our partnerships team when a venue is onboarded. If you notice outdated information, use the "Report an Issue" button on the venue page and we\'ll update it within 24 hours.' },

  // Organisers
  { cat:'Organisers', catIcon:'mdi-calendar-edit-outline', catColor:'#FF8C42', catLabel:'Organisers',
    q:'How do I create an event on TicketVault?', a:'Visit ticketvault.my/organisers and apply for an organiser account. Once approved (usually within 1 business day), you can create events from your dashboard. You\'ll be guided through setting ticket tiers, pricing, dates, and your event page.' },
  { cat:'Organisers', catIcon:'mdi-calendar-edit-outline', catColor:'#FF8C42', catLabel:'Organisers',
    q:'When do I receive payouts from ticket sales?', a:'Payouts are processed daily for completed events, directly to your registered bank account. For ongoing events, you can request an advance payout after 48 hours of sales. TicketVault charges no setup or monthly fees — we only earn our commission when you sell.' },
]

const activeFaqs = computed(() => allFaqs.filter(f => f.cat === activeCategory.value))

const searchResults = computed(() => {
  if (!searchQuery.value) return []
  const q = searchQuery.value.toLowerCase()
  return allFaqs.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
})

const contactChannels = [
  { icon:'mdi-chat-outline',  color:'primary', title:'Live Chat',  sub:'Avg. response: < 2 min',        cta:'Start Chat',    href:'#' },
  { icon:'mdi-email-outline', color:'secondary', title:'Email',    sub:'Reply within 4 business hours',  cta:'Send Email',    href:'mailto:help@ticketvault.my' },
  { icon:'mdi-phone-outline', color:'success',  title:'Phone',     sub:'+60 3-2785 9900 · 9am–9pm',      cta:'Call Us',       href:'tel:+60327859900' },
]

function openFaq(faq) { activeCategory.value = faq.cat; searchQuery.value = '' }
function scrollTo(id)  { document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }) }
</script>

<style scoped>
.help-hero {
  background:linear-gradient(to bottom, rgba(123,97,255,0.06), transparent);
  padding: 80px 0;
}
.help-hero-bg {
  position:absolute; inset:0;
  background:radial-gradient(ellipse 70% 70% at 50% 0%, rgba(123,97,255,0.10) 0%, transparent 65%);
}
.help-headline { font-size:clamp(2.4rem,6vw,4rem); font-weight:800; }

.help-cat-card {
  cursor:pointer;
  border:1px solid rgba(255,255,255,0.05);
  background:rgba(255,255,255,0.02) !important;
  transition:transform 220ms ease, border-color 220ms ease;
}
.help-cat-card:hover { transform:translateY(-5px); border-color:color-mix(in srgb,var(--hc) 30%,transparent); }
.hc-icon-wrap { width:52px; height:52px; border-radius:14px; display:flex; align-items:center; justify-content:center; }

.result-card, .faq-panel {
  border:1px solid rgba(255,255,255,0.05) !important;
  background:rgba(255,255,255,0.02) !important;
  cursor:pointer;
  transition:border-color 150ms ease, background 150ms ease;
}
.result-card:hover { border-color:rgba(255,255,255,0.12) !important; }

.faq-panels .v-expansion-panel { background:transparent !important; }
.faq-title { font-family:var(--font-display) !important; }

.contact-strip {
  background:rgba(255,255,255,0.01);
  border-top:1px solid rgba(255,255,255,0.05);
  padding-bottom:100px;
}
.contact-ch-card {
  border:1px solid rgba(255,255,255,0.06);
  transition:transform 220ms ease;
  text-decoration:none !important;
  color:inherit !important;
}
.contact-ch-card:hover { transform:translateY(-5px); }
</style>
