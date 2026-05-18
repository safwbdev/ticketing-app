<template>
  <main style="padding-top:72px; min-height:100vh;">

    <!-- Hero -->
    <section class="partners-hero section-padding" style="position:relative; overflow:hidden;">
      <div class="partners-hero-bg" />
      <v-container style="max-width:1400px; position:relative; z-index:1;">
        <v-row align="center">
          <v-col cols="12" md="6" class="mb-10 mb-md-0">
            <v-chip color="accent" size="small" class="mb-5 font-weight-bold fade-up">
              <v-icon start size="14">mdi-handshake</v-icon> Partnerships
            </v-chip>
            <h1 class="display-font partners-headline fade-up fade-up-delay-1 mb-5">
              Grow Together<br />
              <span class="gradient-text">With TicketVault.</span>
            </h1>
            <p class="text-body-1 fade-up fade-up-delay-2 mb-8" style="opacity:0.68; line-height:1.8; max-width:480px;">
              Whether you're a venue, event organiser, corporate brand or technology provider — partnering with TicketVault puts you in front of 2.4 million passionate event-goers.
            </p>
            <div class="d-flex flex-wrap gap-3 fade-up fade-up-delay-3">
              <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-8" @click="scrollTo('apply')">
                <v-icon start>mdi-plus-circle</v-icon> Become a Partner
              </v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color:rgba(255,255,255,0.2);" @click="scrollTo('types')">
                Partnership Types
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-flex justify-center justify-md-end">
            <div class="partner-stats-grid fade-up fade-up-delay-2">
              <div v-for="s in heroStats" :key="s.label" class="partner-stat-card glass-card pa-5 text-center">
                <p class="display-font text-h4 font-weight-bold mb-1" :style="`color:${s.color};`">{{ s.value }}</p>
                <p class="text-body-2 font-weight-bold mb-0">{{ s.label }}</p>
                <p class="text-caption mb-0" style="opacity:0.45;">{{ s.sub }}</p>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Partner logos -->
    <section style="border-top:1px solid rgba(255,255,255,0.05); border-bottom:1px solid rgba(255,255,255,0.05); background:rgba(255,255,255,0.01);">
      <v-container style="max-width:1400px;" class="py-10">
        <p class="text-center text-caption text-uppercase font-weight-bold mb-8" style="opacity:0.3; letter-spacing:0.14em;">Trusted by leading organisers & venues</p>
        <div class="d-flex flex-wrap justify-center align-center gap-10">
          <div v-for="p in partnerLogos" :key="p" class="partner-logo-pill display-font">{{ p }}</div>
        </div>
      </v-container>
    </section>

    <!-- Partnership types -->
    <section id="types" class="section-padding">
      <v-container style="max-width:1400px;">
        <v-row justify="center" class="mb-12">
          <v-col cols="12" md="7" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">How We Work Together</p>
            <h2 class="display-font text-h4 font-weight-bold">Partnership Models</h2>
          </v-col>
        </v-row>
        <v-row>
          <v-col v-for="(type, i) in partnerTypes" :key="type.title" cols="12" md="6" :class="`fade-up fade-up-delay-${i+1} ${i < 2 ? 'mb-6' : ''}`">
            <v-card class="partner-type-card pa-7 h-100" :style="`--pt-color:${type.color};`" rounded="xl">
              <div class="d-flex align-start gap-5">
                <div class="pt-icon-wrap flex-shrink-0" :style="`background:${type.color}18;`">
                  <v-icon :color="type.color" size="28">{{ type.icon }}</v-icon>
                </div>
                <div>
                  <h3 class="display-font text-h6 font-weight-bold mb-2">{{ type.title }}</h3>
                  <p class="text-body-2 mb-4" style="opacity:0.65; line-height:1.75;">{{ type.desc }}</p>
                  <div class="d-flex flex-column gap-2">
                    <div v-for="benefit in type.benefits" :key="benefit" class="d-flex align-center gap-2 text-body-2">
                      <v-icon :color="type.color" size="16">mdi-check-circle-outline</v-icon>
                      <span style="opacity:0.8;">{{ benefit }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Testimonial -->
    <section class="section-padding" style="background:rgba(255,255,255,0.01); border-top:1px solid rgba(255,255,255,0.05); border-bottom:1px solid rgba(255,255,255,0.05);">
      <v-container style="max-width:800px;" class="text-center">
        <v-icon color="primary" size="36" class="mb-4">mdi-format-quote-open</v-icon>
        <p class="display-font text-h5 font-weight-bold mb-6" style="line-height:1.5; opacity:0.9;">
          "Switching to TicketVault increased our ticket revenue by 34% in the first quarter. The analytics dashboard alone is worth the partnership."
        </p>
        <div class="d-flex align-center justify-center gap-3">
          <v-avatar size="48" style="border:2px solid rgba(255,184,0,0.4);">
            <v-img src="https://i.pravatar.cc/96?img=33" />
          </v-avatar>
          <div class="text-left">
            <p class="text-body-2 font-weight-bold mb-0">Ahmad Shah</p>
            <p class="text-caption mb-0" style="opacity:0.5;">Director, KL Music Week</p>
          </div>
        </div>
      </v-container>
    </section>

    <!-- Process -->
    <section class="section-padding">
      <v-container style="max-width:1100px;">
        <v-row justify="center" class="mb-12">
          <v-col cols="12" md="7" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">Getting Started</p>
            <h2 class="display-font text-h4 font-weight-bold">Onboarding in 4 Steps</h2>
          </v-col>
        </v-row>
        <v-row>
          <v-col v-for="(step, i) in steps" :key="step.title" cols="12" sm="6" md="3" :class="`fade-up fade-up-delay-${i+1}`">
            <div class="step-card pa-5 h-100 text-center">
              <div class="step-number display-font mb-4">{{ String(i+1).padStart(2,'0') }}</div>
              <v-icon :color="step.color" size="28" class="mb-3">{{ step.icon }}</v-icon>
              <h3 class="display-font text-body-1 font-weight-bold mb-2">{{ step.title }}</h3>
              <p class="text-body-2" style="opacity:0.6; line-height:1.7;">{{ step.desc }}</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Application form -->
    <section id="apply" class="section-padding" style="padding-bottom:120px;">
      <v-container style="max-width:800px;">
        <v-card class="apply-card" rounded="2xl">
          <div class="apply-bg" />
          <div class="pa-8 pa-md-12" style="position:relative; z-index:1;">
            <div class="text-center mb-8">
              <p class="text-overline text-primary mb-2" style="letter-spacing:0.12em;">Apply Today</p>
              <h2 class="display-font text-h4 font-weight-bold mb-3">Start Your Partnership</h2>
              <p class="text-body-1" style="opacity:0.6; line-height:1.75;">Fill in your details and our partnerships team will be in touch within 2 business days.</p>
            </div>

            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.name" label="Full Name" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.company" label="Organisation / Venue" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.email" label="Work Email" type="email" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.phone" label="Phone Number" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12">
                <v-select v-model="form.type" :items="['Venue Partner','Event Organiser','Corporate Sponsor','Technology Partner','Other']" label="Partnership Type" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12">
                <v-textarea v-model="form.message" label="Tell us about your organisation and goals" variant="outlined" density="comfortable" rounded="lg" hide-details rows="4" class="mb-6" />
              </v-col>
            </v-row>

            <v-btn color="primary" size="x-large" block rounded="lg" class="font-weight-bold" :loading="submitting" @click="submitForm">
              <v-icon start>mdi-send</v-icon> Submit Application
            </v-btn>

            <v-alert v-if="submitted" type="success" variant="tonal" density="compact" rounded="lg" class="mt-4">
              Application received! We'll be in touch within 2 business days.
            </v-alert>
          </div>
        </v-card>
      </v-container>
    </section>

  </main>
</template>

<script setup>
import { ref } from 'vue'

const submitting = ref(false)
const submitted  = ref(false)
const form = ref({ name:'', company:'', email:'', phone:'', type:null, message:'' })

const heroStats = [
  { value:'2.4M+', label:'Active Users',      sub:'Monthly event-goers',     color:'#FF3D5A' },
  { value:'340+',  label:'Venue Partners',    sub:'Across Malaysia',          color:'#FFB800' },
  { value:'34%',   label:'Revenue Uplift',    sub:'Avg. first-quarter gain',  color:'#00E676' },
  { value:'RM 0',  label:'Setup Fee',         sub:'Free to onboard',          color:'#00E5FF' },
]

const partnerLogos = ['AXIOM ARENA','DEWAN FILHARMONIK','KLCC CONV.','ISTANA BUDAYA','SKYBAR KL','THE BUNKER','KLMW','GOOD VIBES FEST']

const partnerTypes = [
  {
    icon:'mdi-map-marker-multiple', color:'#FF3D5A', title:'Venue Partners',
    desc:'List your venue and manage event ticketing end-to-end through TicketVault. Ideal for arenas, theatres, clubs and outdoor spaces.',
    benefits:['Real-time capacity dashboard','Integrated QR access control','Daily settlement & instant payouts','Dedicated account manager'],
  },
  {
    icon:'mdi-calendar-star', color:'#FFB800', title:'Event Organisers',
    desc:'Run your event ticketing on our platform with full control over pricing tiers, allocations, presales and discount codes.',
    benefits:['Custom event pages & branding','Dynamic pricing & tiered tickets','Presale & VIP allocation tools','Post-event analytics reports'],
  },
  {
    icon:'mdi-office-building', color:'#7B61FF', title:'Corporate Sponsors',
    desc:'Reach a young, high-spending audience through co-branded event experiences, sponsored categories and in-app activations.',
    benefits:['Co-branded event microsites','Email & push to segmented audiences','On-ground activation support','Brand safety controls'],
  },
  {
    icon:'mdi-code-braces', color:'#00E5FF', title:'Technology Partners',
    desc:'Integrate your tools — payment gateways, CRM, RFID, loyalty programmes — with the TicketVault API ecosystem.',
    benefits:['Full REST & webhook API access','Sandbox environment & docs','Developer support channel','Revenue-share programme'],
  },
]

const steps = [
  { icon:'mdi-file-document-edit-outline', color:'#FF3D5A', title:'Apply',   desc:'Submit your partnership application. We review every submission personally.' },
  { icon:'mdi-phone-outline',              color:'#FFB800', title:'Discovery',desc:'A 30-minute call with our team to understand your goals and fit.'              },
  { icon:'mdi-cog-outline',                color:'#7B61FF', title:'Setup',    desc:'We onboard you, set up your account and run a test event together.'           },
  { icon:'mdi-rocket-launch-outline',      color:'#00E5FF', title:'Launch',   desc:'Go live, sell tickets and track everything in your real-time dashboard.'      },
]

async function submitForm() {
  submitting.value = true
  await new Promise(r => setTimeout(r, 1400))
  submitting.value = false
  submitted.value  = true
}

function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior:'smooth' }) }
</script>

<style scoped>
.partners-hero { background:rgba(255,255,255,0.005); }
.partners-hero-bg {
  position:absolute; inset:0;
  background:
    radial-gradient(ellipse 60% 70% at 5% 40%, rgba(255,184,0,0.08) 0%, transparent 60%),
    radial-gradient(ellipse 50% 60% at 90% 60%, rgba(255,61,90,0.07) 0%, transparent 60%);
}
.partners-headline { font-size:clamp(2.2rem,5vw,3.8rem); font-weight:800; line-height:1.1; }

.partner-stats-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:380px; width:100%; }
.partner-stat-card { border:1px solid rgba(255,255,255,0.06); border-radius:16px; }

.partner-logo-pill { font-weight:800; font-size:0.85rem; letter-spacing:0.1em; opacity:0.18; transition:opacity 200ms; cursor:default; }
.partner-logo-pill:hover { opacity:0.5; }

.partner-type-card {
  border:1px solid rgba(255,255,255,0.06);
  background:rgba(255,255,255,0.02) !important;
  transition:transform 220ms ease, border-color 220ms ease;
}
.partner-type-card:hover { transform:translateY(-5px); border-color:color-mix(in srgb, var(--pt-color) 30%, transparent); }
.pt-icon-wrap { width:56px; height:56px; border-radius:16px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }

.step-card { border:1px solid rgba(255,255,255,0.05); border-radius:20px; background:rgba(255,255,255,0.02); }
.step-number { font-size:2.5rem; font-weight:800; opacity:0.08; line-height:1; }

.apply-card { position:relative; overflow:hidden; background:rgb(var(--v-theme-surface-variant)) !important; border:1px solid rgba(255,255,255,0.07); }
.apply-bg { position:absolute; inset:0; background:radial-gradient(ellipse 60% 70% at 50% 0%, rgba(255,184,0,0.08) 0%, transparent 60%); }
</style>
