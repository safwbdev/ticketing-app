<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Hero -->
    <section class="press-hero section-padding" style="position: relative; overflow: hidden;">
      <div class="press-hero-bg" />
      <v-container style="max-width: 1400px; position: relative; z-index: 1;">
        <v-row align="center">
          <v-col cols="12" md="6" class="mb-10 mb-md-0">
            <v-chip color="secondary" size="small" class="mb-5 font-weight-bold fade-up">
              <v-icon start size="14">mdi-newspaper-variant-outline</v-icon> Newsroom
            </v-chip>
            <h1 class="display-font press-headline fade-up fade-up-delay-1 mb-5">
              TicketVault<br /><span class="gradient-text-cool">In the News.</span>
            </h1>
            <p class="text-body-1 fade-up fade-up-delay-2 mb-8" style="opacity: 0.68; line-height: 1.8; max-width: 460px;">
              Resources for journalists, media partners and content creators. Download assets, read our latest releases, and get in touch with our media team.
            </p>
            <div class="d-flex flex-wrap gap-3 fade-up fade-up-delay-3">
              <v-btn color="secondary" size="large" rounded="lg" class="font-weight-bold px-8" @click="scrollTo('releases')">
                <v-icon start>mdi-newspaper</v-icon> Press Releases
              </v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color:rgba(255,255,255,0.2);" @click="scrollTo('assets')">
                <v-icon start>mdi-download</v-icon> Media Kit
              </v-btn>
            </div>
          </v-col>

          <!-- Stats sidebar -->
          <v-col cols="12" md="5" class="d-flex justify-center justify-md-end">
            <div style="max-width: 360px; width: 100%;" class="fade-up fade-up-delay-2">
              <v-card
                v-for="stat in pressStats"
                :key="stat.label"
                class="press-stat-card glass-card mb-3 pa-4 d-flex align-center gap-4"
                rounded="xl"
              >
                <div class="press-stat-icon" :style="`background: ${stat.color}18;`">
                  <v-icon :color="stat.color" size="22">{{ stat.icon }}</v-icon>
                </div>
                <div>
                  <p class="display-font text-h5 font-weight-bold mb-0">{{ stat.value }}</p>
                  <p class="text-caption mb-0" style="opacity:0.5;">{{ stat.label }}</p>
                </div>
              </v-card>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Featured Coverage -->
    <section class="section-padding" style="background: rgba(255,255,255,0.01); border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05);">
      <v-container style="max-width: 1400px;">
        <p class="text-center text-caption text-uppercase font-weight-bold mb-8" style="opacity:0.35; letter-spacing:0.14em;">Featured Coverage</p>
        <div class="d-flex flex-wrap justify-center align-center gap-10 mb-10">
          <div
            v-for="p in coverage"
            :key="p.outlet"
            class="coverage-logo display-font"
          >
            {{ p.outlet }}
          </div>
        </div>

        <!-- Pull quotes -->
        <v-row justify="center">
          <v-col
            v-for="(quote, i) in pullQuotes"
            :key="i"
            cols="12"
            md="4"
            :class="`fade-up fade-up-delay-${i+1}`"
          >
            <v-card class="quote-card glass-card pa-6 h-100" rounded="xl">
              <v-icon color="primary" size="28" class="mb-3">mdi-format-quote-open</v-icon>
              <p class="text-body-2 mb-4" style="opacity:0.8; line-height:1.8; font-style:italic;">{{ quote.text }}</p>
              <div class="d-flex align-center gap-2">
                <div class="outlet-dot" :style="`background:${quote.color};`" />
                <span class="text-caption font-weight-bold">{{ quote.outlet }}</span>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Press Releases -->
    <section id="releases" class="section-padding">
      <v-container style="max-width: 1100px;">
        <v-row class="mb-10" align="end">
          <v-col>
            <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">Latest</p>
            <h2 class="display-font text-h4 font-weight-bold">Press Releases</h2>
          </v-col>
          <v-col cols="auto">
            <v-text-field
              v-model="releaseSearch"
              placeholder="Search…"
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              density="compact"
              hide-details
              rounded="lg"
              style="min-width:200px;"
            />
          </v-col>
        </v-row>

        <v-card
          v-for="(release, i) in filteredReleases"
          :key="release.id"
          :class="`release-card glass-card mb-4 fade-up fade-up-delay-${Math.min(i+1,4)}`"
          rounded="xl"
          @click="openRelease(release)"
        >
          <div class="d-flex align-center pa-5 gap-5">
            <div class="release-date-block text-center flex-shrink-0">
              <p class="display-font text-h5 font-weight-bold mb-0 text-primary">{{ release.day }}</p>
              <p class="text-caption mb-0" style="opacity:0.5; text-transform:uppercase; letter-spacing:0.08em;">{{ release.month }}</p>
              <p class="text-caption mb-0" style="opacity:0.35;">{{ release.year }}</p>
            </div>
            <v-divider vertical style="border-color:rgba(255,255,255,0.08); height:56px; align-self:center;" />
            <div class="flex-grow-1">
              <v-chip :color="release.tagColor" size="x-small" class="mb-2 font-weight-bold">{{ release.tag }}</v-chip>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ release.title }}</h3>
              <p class="text-body-2 mb-0" style="opacity:0.55; line-height:1.6;">{{ release.excerpt }}</p>
            </div>
            <v-icon size="18" style="opacity:0.3; flex-shrink:0;" class="d-none d-sm-flex">mdi-chevron-right</v-icon>
          </div>
        </v-card>
      </v-container>
    </section>

    <!-- Media Kit / Assets -->
    <section id="assets" class="section-padding" style="background: rgba(255,255,255,0.01); border-top: 1px solid rgba(255,255,255,0.05);">
      <v-container style="max-width: 1100px;">
        <v-row justify="center" class="mb-10">
          <v-col cols="12" md="7" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">Downloads</p>
            <h2 class="display-font text-h4 font-weight-bold mb-3">Media Kit & Brand Assets</h2>
            <p class="text-body-1" style="opacity:0.6; line-height:1.75;">
              Everything you need to write about, feature or collaborate with TicketVault. All assets are pre-cleared for editorial use.
            </p>
          </v-col>
        </v-row>
        <v-row>
          <v-col v-for="(asset, i) in mediaAssets" :key="asset.title" cols="12" sm="6" md="3" :class="`fade-up fade-up-delay-${i+1}`">
            <v-card class="asset-card glass-card pa-5 text-center h-100" rounded="xl" @click="fakeDownload(asset)">
              <div class="asset-icon-wrap mb-4 mx-auto" :style="`background:${asset.color}18;`">
                <v-icon :color="asset.color" size="28">{{ asset.icon }}</v-icon>
              </div>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ asset.title }}</h3>
              <p class="text-caption mb-4" style="opacity:0.5;">{{ asset.desc }}</p>
              <v-btn
                :color="asset.color"
                variant="tonal"
                size="small"
                rounded="lg"
                prepend-icon="mdi-download"
                class="font-weight-bold"
              >
                Download
              </v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Press Contact -->
    <section class="section-padding" style="padding-bottom:120px;">
      <v-container style="max-width: 800px;">
        <v-card class="press-contact-card" rounded="2xl">
          <div class="press-contact-bg" />
          <div class="pa-10 pa-md-14 text-center" style="position:relative; z-index:1;">
            <v-avatar size="72" class="mb-5" style="border: 3px solid rgba(0,229,255,0.3);">
              <v-img src="https://i.pravatar.cc/144?img=25" />
            </v-avatar>
            <h2 class="display-font text-h5 font-weight-bold mb-1">Priya Anand</h2>
            <p class="text-body-2 text-secondary font-weight-bold mb-1">Head of Communications</p>
            <p class="text-caption mb-6" style="opacity:0.45;">Response time: within 4 business hours</p>
            <div class="d-flex justify-center flex-wrap gap-3">
              <v-btn color="secondary" size="large" rounded="lg" class="font-weight-bold px-8" prepend-icon="mdi-email-outline">
                press@ticketvault.my
              </v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color:rgba(255,255,255,0.2);" prepend-icon="mdi-phone-outline">
                +60 3-2785 9900
              </v-btn>
            </div>
          </div>
        </v-card>
      </v-container>
    </section>

    <!-- Release detail dialog -->
    <v-dialog v-model="releaseDialog" max-width="700" scrollable>
      <v-card v-if="selectedRelease" rounded="xl">
        <div class="pa-6 pb-0">
          <div class="d-flex align-start justify-space-between mb-3">
            <v-chip :color="selectedRelease.tagColor" size="small" class="font-weight-bold">{{ selectedRelease.tag }}</v-chip>
            <v-btn icon="mdi-close" variant="text" size="small" @click="releaseDialog=false" />
          </div>
          <h2 class="display-font text-h5 font-weight-bold mb-2">{{ selectedRelease.title }}</h2>
          <p class="text-caption mb-4" style="opacity:0.45;">{{ selectedRelease.day }} {{ selectedRelease.month }} {{ selectedRelease.year }} · TicketVault Newsroom</p>
          <v-divider style="border-color:rgba(255,255,255,0.08);" />
        </div>
        <v-card-text class="pa-6">
          <p v-for="(para, i) in selectedRelease.body" :key="i" class="text-body-2 mb-4" style="opacity:0.75; line-height:1.85;">{{ para }}</p>
        </v-card-text>
      </v-card>
    </v-dialog>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const releaseSearch = ref('')
const releaseDialog = ref(false)
const selectedRelease = ref(null)

const pressStats = [
  { icon: 'mdi-newspaper-variant', value: '200+',  label: 'Media mentions in 2024',   color: '#00E5FF' },
  { icon: 'mdi-microphone',        value: '48',    label: 'Podcast features',          color: '#FF3D5A' },
  { icon: 'mdi-trophy-outline',    value: '6',     label: 'Industry awards',           color: '#FFB800' },
  { icon: 'mdi-account-tie',       value: '12',    label: 'Speaking engagements',      color: '#7B61FF' },
]

const coverage = [
  { outlet: 'TECH IN ASIA' },
  { outlet: 'THE EDGE' },
  { outlet: 'FORBES ASIA' },
  { outlet: 'VULCAN POST' },
  { outlet: 'KL NOW' },
]

const pullQuotes = [
  { text: 'TicketVault has fundamentally changed expectations for what a ticketing app should look like. It\'s the Stripe of live events.',  outlet: 'Tech in Asia',  color: '#00E5FF' },
  { text: 'In a market plagued by scalpers and broken flows, TicketVault stands out as genuinely trustworthy. A rare thing.',               outlet: 'Vulcan Post',   color: '#7B61FF' },
  { text: 'The design alone puts global competitors to shame. But it\'s the zero-fraud record that really sets them apart.',                outlet: 'Forbes Asia',   color: '#FFB800' },
]

const releases = [
  {
    id: 1, day: '12', month: 'May', year: '2025',
    tag: 'Funding', tagColor: 'success',
    title: 'TicketVault Raises RM 24M Series B to Expand Across Southeast Asia',
    excerpt: 'Funding led by Sequoia Southeast Asia will accelerate expansion into Singapore, Thailand and Indonesia.',
    body: [
      'TicketVault, Malaysia\'s leading event ticketing platform, today announced the close of a RM 24 million Series B funding round led by Sequoia Southeast Asia, with participation from returning investors Intres Capital and KV Asia.',
      'The new capital will be deployed to expand TicketVault\'s operations across Singapore, Thailand and Indonesia, with dedicated teams and localised product experiences for each market.',
      '"We\'ve proven the model in Malaysia — 2.4 million tickets, zero fraud incidents, and an NPS that rivals the best consumer apps globally," said CEO Nadira Hanum. "This round lets us bring that same quality to the rest of Southeast Asia."',
      'The company plans to double its engineering headcount and open regional offices in Singapore and Bangkok by Q4 2025.',
    ],
  },
  {
    id: 2, day: '28', month: 'Mar', year: '2025',
    tag: 'Product', tagColor: 'secondary',
    title: 'TicketVault Launches AI-Powered Personalised Event Recommendations',
    excerpt: 'New machine learning system surfaces hyper-relevant events based on past behaviour, social signals and real-time availability.',
    body: [
      'TicketVault today launched its next-generation recommendation engine, powered by a custom-built machine learning model trained on anonymised purchase behaviour, search patterns and real-time inventory data.',
      'Early beta testing showed a 38% increase in event discovery for users who had not previously purchased tickets in a category, opening up new audiences for partner organisers.',
      '"The best event for you shouldn\'t require scrolling for 20 minutes," said Head of Product Mei Lin Tan. "Our model surfaces it within the first three cards."',
      'The feature is live for all users on iOS, Android and web as of today.',
    ],
  },
  {
    id: 3, day: '14', month: 'Jan', year: '2025',
    tag: 'Milestone', tagColor: 'warning',
    title: 'TicketVault Crosses 2 Million Tickets Sold — With Zero Fraud Incidents',
    excerpt: 'The platform\'s blockchain verification system has processed over two million transactions without a single confirmed counterfeit.',
    body: [
      'TicketVault has officially crossed the two million ticket milestone, cementing its position as the largest independent ticketing platform in Malaysia.',
      'Notably, the company has maintained a perfect fraud record across all transactions — a result of its proprietary blockchain-based ticket verification system, which generates a unique cryptographic fingerprint for every ticket issued.',
      '"Every ticket we issue has a chain of custody that\'s impossible to spoof," said CTO Reza Fauzi. "Scalpers and counterfeiters simply cannot compete with cryptographic guarantees."',
      'The company announced it will publish a full Transparency Report detailing its security architecture later this quarter.',
    ],
  },
  {
    id: 4, day: '02', month: 'Nov', year: '2024',
    tag: 'Partnership', tagColor: 'primary',
    title: 'TicketVault Named Official Ticketing Partner for KL Music Week 2025',
    excerpt: 'Multi-year partnership will see TicketVault power all ticket sales, access control and fan experience for the annual festival.',
    body: [
      'TicketVault and KL Music Week organisers today announced a multi-year partnership designating TicketVault as the exclusive official ticketing platform for the annual festival, expected to draw over 60,000 attendees in 2025.',
      'Under the agreement, TicketVault will manage ticket sales, QR code access control, merchandise pre-orders and real-time capacity monitoring across all 14 stages.',
      '"We evaluated every major platform globally," said KL Music Week director Ahmad Shah. "TicketVault was the only one that could handle our scale with the experience quality we demand for our fans."',
    ],
  },
]

const filteredReleases = computed(() => {
  if (!releaseSearch.value) return releases
  const q = releaseSearch.value.toLowerCase()
  return releases.filter(r => r.title.toLowerCase().includes(q) || r.excerpt.toLowerCase().includes(q))
})

const mediaAssets = [
  { icon: 'mdi-image-multiple-outline', title: 'Logo Pack',       desc: 'SVG, PNG in all variants',        color: '#FF3D5A' },
  { icon: 'mdi-palette-outline',        title: 'Brand Guidelines', desc: 'Colours, type, usage rules',     color: '#7B61FF' },
  { icon: 'mdi-account-circle-outline', title: 'Exec Headshots',  desc: 'Hi-res team photography',        color: '#00E5FF' },
  { icon: 'mdi-file-document-outline',  title: 'Fact Sheet',      desc: 'One-page company overview',      color: '#FFB800' },
]

function openRelease(r) { selectedRelease.value = r; releaseDialog.value = true }
function fakeDownload(a) { alert(`Downloading: ${a.title} (placeholder)`) }
function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
</script>

<style scoped>
.press-hero { background: rgba(255,255,255,0.005); }
.press-hero-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 5% 40%, rgba(0,229,255,0.08) 0%, transparent 60%),
    radial-gradient(ellipse 40% 50% at 95% 60%, rgba(123,97,255,0.07) 0%, transparent 60%);
}
.press-headline { font-size: clamp(2.2rem, 5vw, 3.8rem); font-weight:800; line-height:1.1; }

.press-stat-card { border: 1px solid rgba(255,255,255,0.06); }
.press-stat-icon { width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }

.coverage-logo { font-weight:800; font-size:1rem; letter-spacing:0.1em; opacity:0.2; transition:opacity 200ms ease; cursor:default; }
.coverage-logo:hover { opacity:0.55; }

.quote-card { border: 1px solid rgba(255,255,255,0.07); transition: transform 220ms ease; }
.quote-card:hover { transform: translateY(-5px); }
.outlet-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }

.release-card { border: 1px solid rgba(255,255,255,0.05); cursor:pointer; transition:transform 180ms ease, border-color 180ms ease; }
.release-card:hover { transform: translateX(4px); border-color: rgba(255,255,255,0.12); }
.release-date-block { min-width: 48px; }

.asset-card { border: 1px solid rgba(255,255,255,0.05); cursor:pointer; transition: transform 220ms ease, border-color 220ms ease; }
.asset-card:hover { transform: translateY(-5px); border-color: rgba(255,255,255,0.12); }
.asset-icon-wrap { width:56px; height:56px; border-radius:16px; display:flex; align-items:center; justify-content:center; }

.press-contact-card { position:relative; overflow:hidden; background: rgb(var(--v-theme-surface-variant)) !important; border: 1px solid rgba(255,255,255,0.07); }
.press-contact-bg {
  position:absolute; inset:0;
  background: radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,229,255,0.07) 0%, transparent 70%);
}
</style>
