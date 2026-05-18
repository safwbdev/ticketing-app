<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Hero -->
    <section class="careers-hero section-padding" style="position: relative; overflow: hidden;">
      <div class="careers-hero-bg" />
      <v-container style="max-width: 1400px; position: relative; z-index: 1;">
        <v-row align="center">
          <v-col cols="12" md="6" class="mb-10 mb-md-0">
            <v-chip color="success" size="small" class="mb-5 font-weight-bold fade-up">
              <span class="pulse-dot mr-2" style="background: #00E676;" />
              We're Hiring
            </v-chip>
            <h1 class="display-font careers-headline fade-up fade-up-delay-1 mb-5">
              Build the Future<br />
              of <span class="gradient-text">Live Events.</span>
            </h1>
            <p class="text-body-1 fade-up fade-up-delay-2 mb-8" style="opacity: 0.68; line-height: 1.8; max-width: 480px;">
              We're a small team with a big mission. If you care about craftsmanship, live culture, and building products that genuinely delight people — you'll fit right in.
            </p>
            <div class="d-flex flex-wrap gap-3 fade-up fade-up-delay-3">
              <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-8" @click="scrollToJobs">
                <v-icon start>mdi-briefcase-outline</v-icon> See Open Roles
              </v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color:rgba(255,255,255,0.2);">
                <v-icon start>mdi-information-outline</v-icon> Our Culture
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-flex justify-center justify-md-end">
            <div class="perks-grid fade-up fade-up-delay-2">
              <div v-for="perk in perks" :key="perk.title" class="perk-card glass-card pa-4 d-flex align-center gap-3">
                <div class="perk-icon" :style="`background: ${perk.color}18;`">
                  <v-icon :color="perk.color" size="20">{{ perk.icon }}</v-icon>
                </div>
                <div>
                  <p class="text-body-2 font-weight-bold mb-0">{{ perk.title }}</p>
                  <p class="text-caption mb-0" style="opacity:0.5;">{{ perk.sub }}</p>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Culture values -->
    <section class="section-padding" style="background: rgba(255,255,255,0.01); border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05);">
      <v-container style="max-width: 1400px;">
        <v-row justify="center" class="mb-10">
          <v-col cols="12" md="6" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">Life at TicketVault</p>
            <h2 class="display-font text-h4 font-weight-bold">How We Work</h2>
          </v-col>
        </v-row>
        <v-row>
          <v-col v-for="(c, i) in culture" :key="c.title" cols="12" sm="6" md="3" :class="`fade-up fade-up-delay-${i+1}`">
            <div class="culture-card pa-6 h-100" :style="`--cc: ${c.color};`">
              <v-icon :color="c.color" size="32" class="mb-4">{{ c.icon }}</v-icon>
              <h3 class="display-font text-body-1 font-weight-bold mb-2">{{ c.title }}</h3>
              <p class="text-body-2" style="opacity:0.6; line-height:1.7;">{{ c.desc }}</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Open Roles -->
    <section id="open-roles" class="section-padding">
      <v-container style="max-width: 1000px;">
        <v-row justify="center" class="mb-10">
          <v-col cols="12" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">{{ totalJobs }} Open Positions</p>
            <h2 class="display-font text-h4 font-weight-bold">Find Your Role</h2>
          </v-col>
        </v-row>

        <!-- Department filter -->
        <div class="d-flex justify-center flex-wrap gap-2 mb-8">
          <v-chip-group v-model="activeDept" mandatory selected-class="text-primary">
            <v-chip v-for="d in departments" :key="d" :value="d" size="small" variant="tonal" filter>{{ d }}</v-chip>
          </v-chip-group>
        </div>

        <!-- Job listings -->
        <div v-for="dept in filteredDepts" :key="dept.name" class="mb-8">
          <p class="text-overline mb-4 font-weight-bold" style="opacity:0.45; letter-spacing:0.1em;">{{ dept.name }}</p>
          <v-card
            v-for="job in dept.jobs"
            :key="job.title"
            class="job-card mb-3 glass-card"
            rounded="xl"
            @click="openJob(job)"
          >
            <div class="d-flex align-center pa-5 gap-4">
              <div class="job-icon-wrap flex-shrink-0" :style="`background: ${dept.color}18;`">
                <v-icon :color="dept.color" size="22">{{ dept.icon }}</v-icon>
              </div>
              <div class="flex-grow-1">
                <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ job.title }}</h3>
                <div class="d-flex flex-wrap gap-3 text-caption" style="opacity:0.55;">
                  <span><v-icon size="12" class="mr-1">mdi-map-marker-outline</v-icon>{{ job.location }}</span>
                  <span><v-icon size="12" class="mr-1">mdi-clock-outline</v-icon>{{ job.type }}</span>
                  <span><v-icon size="12" class="mr-1">mdi-currency-usd</v-icon>{{ job.salary }}</span>
                </div>
              </div>
              <div class="d-flex align-center gap-2 flex-shrink-0">
                <v-chip :color="dept.color" size="x-small" variant="tonal" class="d-none d-sm-flex">{{ dept.name }}</v-chip>
                <v-icon size="18" style="opacity:0.4;">mdi-chevron-right</v-icon>
              </div>
            </div>
          </v-card>
        </div>
      </v-container>
    </section>

    <!-- Job detail dialog -->
    <v-dialog v-model="jobDialog" max-width="680" scrollable>
      <v-card v-if="selectedJob" rounded="xl">
        <div class="pa-6 pb-0">
          <div class="d-flex align-start justify-space-between mb-1">
            <h2 class="display-font text-h5 font-weight-bold">{{ selectedJob.title }}</h2>
            <v-btn icon="mdi-close" variant="text" size="small" @click="jobDialog=false" />
          </div>
          <div class="d-flex flex-wrap gap-3 text-caption mb-5" style="opacity:0.55;">
            <span><v-icon size="12" class="mr-1">mdi-map-marker-outline</v-icon>{{ selectedJob.location }}</span>
            <span><v-icon size="12" class="mr-1">mdi-clock-outline</v-icon>{{ selectedJob.type }}</span>
            <span><v-icon size="12" class="mr-1">mdi-currency-usd</v-icon>{{ selectedJob.salary }}</span>
          </div>
          <v-divider style="border-color:rgba(255,255,255,0.08);" />
        </div>
        <v-card-text class="pa-6">
          <h3 class="display-font text-body-1 font-weight-bold mb-2">About the Role</h3>
          <p class="text-body-2 mb-5" style="opacity:0.7; line-height:1.8;">{{ selectedJob.desc }}</p>
          <h3 class="display-font text-body-1 font-weight-bold mb-2">What You'll Do</h3>
          <ul class="pl-4 mb-5">
            <li v-for="r in selectedJob.responsibilities" :key="r" class="text-body-2 mb-2" style="opacity:0.7; line-height:1.7;">{{ r }}</li>
          </ul>
          <h3 class="display-font text-body-1 font-weight-bold mb-2">What We're Looking For</h3>
          <ul class="pl-4 mb-6">
            <li v-for="r in selectedJob.requirements" :key="r" class="text-body-2 mb-2" style="opacity:0.7; line-height:1.7;">{{ r }}</li>
          </ul>
        </v-card-text>
        <div class="pa-6 pt-0">
          <v-btn color="primary" size="large" block rounded="lg" class="font-weight-bold">
            <v-icon start>mdi-send</v-icon> Apply Now
          </v-btn>
        </div>
      </v-card>
    </v-dialog>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeDept = ref('All')
const jobDialog = ref(false)
const selectedJob = ref(null)

const perks = [
  { icon: 'mdi-home-outline',          title: 'Remote-First',        sub: 'Work from anywhere',          color: '#00E5FF' },
  { icon: 'mdi-ticket-confirmation',   title: 'Free Event Tickets',  sub: 'Monthly allowance',           color: '#FF3D5A' },
  { icon: 'mdi-school-outline',        title: 'Learning Budget',     sub: 'RM 5k/year for growth',       color: '#FFB800' },
  { icon: 'mdi-heart-pulse',           title: 'Full Health Cover',   sub: 'Medical, dental & optical',   color: '#00E676' },
  { icon: 'mdi-beach',                 title: 'Unlimited PTO',       sub: 'Take what you need',          color: '#7B61FF' },
  { icon: 'mdi-food',                  title: 'Daily Meal Credits',  sub: 'Lunch on us',                 color: '#FF8C42' },
]

const culture = [
  { icon: 'mdi-lightbulb-outline', title: 'Default to Transparency', desc: 'We share context, not just tasks. Everyone understands the why behind decisions.', color: '#FFB800' },
  { icon: 'mdi-run-fast',          title: 'Bias for Action',         desc: 'We ship fast, learn faster. Good decisions made quickly beat perfect ones made slowly.', color: '#FF3D5A' },
  { icon: 'mdi-account-group',     title: 'Low Ego, High Output',    desc: 'We leave titles at the door. The best idea wins, regardless of who has it.', color: '#00E5FF' },
  { icon: 'mdi-star-shooting',     title: 'Raise the Bar',           desc: 'We hold ourselves to exceptionally high standards in craft, care and communication.', color: '#7B61FF' },
]

const allDepts = [
  {
    name: 'Engineering',
    icon: 'mdi-code-braces',
    color: '#00E5FF',
    jobs: [
      {
        title: 'Senior Frontend Engineer (Vue)',
        location: 'Remote / KL',
        type: 'Full-time',
        salary: 'RM 10–16k/mo',
        desc: 'Own the frontend experience for millions of event-goers. You\'ll work across our booking flow, event discovery, and live scanning apps.',
        responsibilities: ['Lead architecture of our Vue 3 + Vuetify frontend', 'Collaborate with design to build pixel-perfect, accessible UIs', 'Improve Core Web Vitals and perceived performance', 'Mentor junior engineers and conduct code reviews'],
        requirements: ['4+ years Vue.js experience', 'Strong CSS/animation skills', 'Experience with Pinia and Vue Router', 'Obsession with performance and UX quality'],
      },
      {
        title: 'Backend Engineer (Node/Go)',
        location: 'Remote / KL',
        type: 'Full-time',
        salary: 'RM 9–15k/mo',
        desc: 'Build and scale the APIs powering our ticketing platform — from real-time seat locking to payment processing and QR validation.',
        responsibilities: ['Design and ship RESTful and GraphQL APIs', 'Own the seat-reservation and inventory locking system', 'Integrate payment gateways (Stripe, FPX, GrabPay)', 'Write observability-first code with full test coverage'],
        requirements: ['3+ years Node.js or Go', 'Experience with PostgreSQL and Redis', 'Familiarity with event-driven architecture', 'Security-conscious mindset'],
      },
      {
        title: 'Mobile Engineer (React Native)',
        location: 'Kuala Lumpur',
        type: 'Full-time',
        salary: 'RM 8–13k/mo',
        desc: 'Build the iOS and Android apps that fans use on the ground at events. From ticket scanning to digital wallets.',
        responsibilities: ['Develop and ship React Native features across iOS and Android', 'Implement QR code scanning and offline-first ticket storage', 'Work with native modules for camera and NFC', 'Optimise app startup time and bundle size'],
        requirements: ['3+ years React Native', 'Shipped at least one app to both stores', 'Understanding of native performance profiling', 'Experience with Expo or bare workflow'],
      },
    ],
  },
  {
    name: 'Design',
    icon: 'mdi-palette-outline',
    color: '#7B61FF',
    jobs: [
      {
        title: 'Senior Product Designer',
        location: 'Remote / KL',
        type: 'Full-time',
        salary: 'RM 8–13k/mo',
        desc: 'Define how millions of fans discover and book events. You\'ll own end-to-end product design from discovery through checkout.',
        responsibilities: ['Own design of core consumer flows: discovery, detail, checkout', 'Run user research sessions and synthesise findings', 'Create and maintain the TicketVault design system', 'Partner directly with engineering to implement designs'],
        requirements: ['5+ years product design experience', 'Mastery of Figma', 'Strong systems-thinking and component design skills', 'Portfolio showing complex problem-solving'],
      },
    ],
  },
  {
    name: 'Marketing',
    icon: 'mdi-bullhorn-outline',
    color: '#FF8C42',
    jobs: [
      {
        title: 'Growth Marketing Manager',
        location: 'Kuala Lumpur',
        type: 'Full-time',
        salary: 'RM 7–11k/mo',
        desc: 'Own acquisition and retention across paid, organic, and CRM channels. Drive the numbers that matter: tickets sold and repeat buyers.',
        responsibilities: ['Manage paid social and SEM campaigns across Google, Meta, TikTok', 'Own email/push CRM with Braze or equivalent', 'Run A/B tests on landing pages and onboarding', 'Report weekly on CAC, ROAS and LTV trends'],
        requirements: ['3+ years performance marketing', 'Data-driven with SQL or Looker exposure', 'Experience marketing consumer apps or marketplaces', 'Strong written communication'],
      },
    ],
  },
  {
    name: 'Operations',
    icon: 'mdi-cog-outline',
    color: '#00E676',
    jobs: [
      {
        title: 'Venue Partnerships Manager',
        location: 'Kuala Lumpur',
        type: 'Full-time',
        salary: 'RM 6–10k/mo',
        desc: 'Expand our venue network across Malaysia and Southeast Asia. Build long-term partnerships that drive mutual growth.',
        responsibilities: ['Source, pitch and onboard new venue partners', 'Negotiate commercial agreements and revenue share', 'Ensure partners are set up for success with training and tooling', 'Track partner health metrics and manage renewals'],
        requirements: ['3+ years in partnerships, BD or account management', 'Strong existing network in events / hospitality a plus', 'Confident presenter and negotiator', 'Willing to travel within Malaysia'],
      },
      {
        title: 'Customer Success Specialist',
        location: 'Remote / KL',
        type: 'Full-time',
        salary: 'RM 3.5–5.5k/mo',
        desc: 'Be the voice of TicketVault to our fans and organizers — resolving issues quickly and turning problems into loyalty.',
        responsibilities: ['Handle inbound tickets via chat, email and phone', 'Process refunds, transfers and ticket reissues', 'Identify recurring issues and escalate to product team', 'Maintain 95%+ CSAT target'],
        requirements: ['1+ year customer support experience', 'Empathetic communicator with fast typing', 'Familiarity with Zendesk or Freshdesk', 'Fluent English and Bahasa Malaysia'],
      },
    ],
  },
]

const departments = computed(() => ['All', ...allDepts.map(d => d.name)])
const totalJobs = computed(() => allDepts.reduce((sum, d) => sum + d.jobs.length, 0))

const filteredDepts = computed(() =>
  activeDept.value === 'All' ? allDepts : allDepts.filter(d => d.name === activeDept.value)
)

function openJob(job) {
  selectedJob.value = job
  jobDialog.value = true
}

function scrollToJobs() {
  document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.careers-hero { background: rgba(255,255,255,0.005); }
.careers-hero-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 10% 40%, rgba(0,230,118,0.08) 0%, transparent 60%),
    radial-gradient(ellipse 50% 60% at 90% 60%, rgba(0,229,255,0.06) 0%, transparent 60%);
}
.careers-headline {
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  font-weight: 800; line-height: 1.1;
}
.perks-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  max-width: 420px;
  width: 100%;
}
.perk-card {
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.06);
}
.perk-icon {
  width: 40px; height: 40px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.culture-card {
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 20px;
  background: rgba(255,255,255,0.02);
  transition: transform 220ms ease, border-color 220ms ease;
}
.culture-card:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--cc) 30%, transparent);
}
.job-card {
  cursor: pointer;
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}
.job-card:hover {
  transform: translateX(4px);
  border-color: rgba(255,255,255,0.12);
  box-shadow: 0 8px 30px rgba(0,0,0,0.2) !important;
}
.job-icon-wrap {
  width: 44px; height: 44px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
}
</style>
