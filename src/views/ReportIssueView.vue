<template>
  <main style="padding-top:72px; min-height:100vh;">
    <v-container style="max-width:840px;" class="py-16">

      <div class="mb-10 fade-up">
        <v-btn variant="text" prepend-icon="mdi-arrow-left" size="small" class="mb-4" to="/help" style="opacity:0.6;">
          Back to Help Center
        </v-btn>
        <v-chip color="error" size="small" class="mb-4 font-weight-bold d-flex w-auto align-self-start" style="width:fit-content;">
          <v-icon start size="14">mdi-alert-circle-outline</v-icon> Report an Issue
        </v-chip>
        <h1 class="display-font text-h3 font-weight-bold mb-4">Tell Us What Went Wrong</h1>
        <p class="text-body-1" style="opacity:0.65; line-height:1.8; max-width:560px;">
          Your report helps us fix problems faster and improve TicketVault for everyone. We review every submission.
        </p>
      </div>

      <!-- Issue type selector -->
      <div class="mb-8 fade-up fade-up-delay-1">
        <p class="text-overline mb-4" style="letter-spacing:0.1em; opacity:0.5;">What type of issue?</p>
        <v-row>
          <v-col v-for="type in issueTypes" :key="type.value" cols="6" sm="4" md="3">
            <div
              :class="['issue-type-card pa-4 text-center', selectedType === type.value ? 'type-selected' : '']"
              :style="`--it-color:${type.color};`"
              @click="selectedType = type.value"
            >
              <v-icon :color="selectedType===type.value ? type.color : ''" size="24" class="mb-2">{{ type.icon }}</v-icon>
              <p class="text-caption font-weight-bold mb-0" style="line-height:1.3;">{{ type.label }}</p>
            </div>
          </v-col>
        </v-row>
      </div>

      <!-- Form -->
      <v-card class="report-form-card pa-7 fade-up fade-up-delay-2" rounded="xl">
        <h2 class="display-font text-h6 font-weight-bold mb-6">
          {{ selectedType ? issueTypes.find(t=>t.value===selectedType)?.label : 'Issue' }} Details
        </h2>

        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.name" label="Your Name" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.email" label="Email Address" type="email" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
          </v-col>
          <v-col cols="12">
            <v-text-field v-model="form.bookingRef" label="Booking Reference (if applicable)" placeholder="e.g. TV-2025-84729" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
          </v-col>
          <v-col cols="12">
            <v-text-field v-model="form.subject" label="Subject" placeholder="Brief description of the issue" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
          </v-col>
          <v-col cols="12">
            <v-textarea v-model="form.description" label="Full Description" placeholder="Please describe what happened, what you expected, and any steps to reproduce the issue…" variant="outlined" density="comfortable" rounded="lg" hide-details rows="6" class="mb-4" />
          </v-col>
          <v-col cols="12">
            <v-select v-model="form.severity" :items="severities" label="How severe is this issue?" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
          </v-col>
          <v-col cols="12">
            <!-- File upload placeholder -->
            <div class="upload-area mb-6" @click="uploadTriggered=true" :class="uploadTriggered ? 'upload-active' : ''">
              <v-icon size="28" class="mb-2" style="opacity:0.4;">mdi-cloud-upload-outline</v-icon>
              <p class="text-body-2 font-weight-bold mb-0" style="opacity:0.7;">Attach screenshots or files</p>
              <p class="text-caption mb-0" style="opacity:0.4;">PNG, JPG, PDF up to 10MB each</p>
              <v-chip v-if="uploadTriggered" color="success" size="x-small" class="mt-2">screenshot.png (placeholder)</v-chip>
            </div>
          </v-col>
        </v-row>

        <v-btn color="error" size="x-large" block rounded="lg" class="font-weight-bold" :loading="submitting" :disabled="!selectedType" @click="submit">
          <v-icon start>mdi-send</v-icon> Submit Report
        </v-btn>

        <v-alert v-if="submitted" type="success" variant="tonal" density="compact" rounded="lg" class="mt-4">
          <strong>Report received!</strong> Reference: #{{ reportRef }}. We'll investigate and follow up within 24 hours.
        </v-alert>

        <p class="text-center text-caption mt-5" style="opacity:0.35;">
          All reports are reviewed by a human. Urgent issues (payment failures, security concerns) are escalated immediately.
        </p>
      </v-card>

      <!-- Status check -->
      <v-card class="mt-8 glass-card pa-6 d-flex align-center gap-5 fade-up fade-up-delay-3" rounded="xl">
        <v-icon color="secondary" size="28">mdi-magnify</v-icon>
        <div class="flex-grow-1">
          <p class="text-body-2 font-weight-bold mb-0">Already submitted a report?</p>
          <p class="text-caption mb-0" style="opacity:0.5;">Check the status of an existing report with your reference number.</p>
        </div>
        <v-btn color="secondary" variant="tonal" size="small" rounded="lg" class="font-weight-bold flex-shrink-0">
          Check Status
        </v-btn>
      </v-card>

    </v-container>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const selectedType  = ref(null)
const submitting    = ref(false)
const submitted     = ref(false)
const uploadTriggered = ref(false)
const reportRef     = ref('')

const form = ref({ name:'', email:'', bookingRef:'', subject:'', description:'', severity:null })

const issueTypes = [
  { value:'payment',    label:'Payment Failed',      icon:'mdi-credit-card-off-outline', color:'#FF3D5A' },
  { value:'ticket',     label:'Ticket Problem',       icon:'mdi-ticket-outline',          color:'#FFB800' },
  { value:'refund',     label:'Refund Issue',         icon:'mdi-cash-refund',             color:'#00E676' },
  { value:'account',    label:'Account / Login',      icon:'mdi-account-alert-outline',   color:'#00E5FF' },
  { value:'bug',        label:'App Bug',              icon:'mdi-bug-outline',             color:'#7B61FF' },
  { value:'venue',      label:'Venue Info Error',     icon:'mdi-map-marker-alert-outline',color:'#FF8C42' },
  { value:'fraud',      label:'Suspected Fraud',      icon:'mdi-shield-alert-outline',    color:'#FF3D5A' },
  { value:'other',      label:'Other',                icon:'mdi-dots-horizontal',         color:'#9E9E9E' },
]

const severities = [
  'Low — Minor inconvenience',
  'Medium — Affected my experience',
  'High — Unable to complete a purchase',
  'Critical — Payment taken, no ticket received',
]

async function submit() {
  submitting.value = true
  await new Promise(r => setTimeout(r, 1400))
  submitting.value = false
  submitted.value  = true
  reportRef.value  = 'TV-' + Math.floor(100000 + Math.random() * 900000)
}
</script>

<style scoped>
.issue-type-card {
  border:1px solid rgba(255,255,255,0.06);
  border-radius:14px;
  cursor:pointer;
  background:rgba(255,255,255,0.02);
  transition:border-color 160ms ease, background 160ms ease, transform 160ms ease;
}
.issue-type-card:hover { border-color:rgba(255,255,255,0.14); transform:translateY(-2px); }
.type-selected {
  border-color:color-mix(in srgb, var(--it-color) 50%, transparent) !important;
  background:color-mix(in srgb, var(--it-color) 8%, transparent) !important;
}

.report-form-card {
  background:rgb(var(--v-theme-surface)) !important;
  border:1px solid rgba(255,255,255,0.07);
}

.upload-area {
  border:2px dashed rgba(255,255,255,0.10);
  border-radius:14px;
  padding:28px;
  text-align:center;
  cursor:pointer;
  transition:border-color 160ms ease, background 160ms ease;
  display:flex; flex-direction:column; align-items:center;
}
.upload-area:hover, .upload-active {
  border-color:rgba(255,61,90,0.35);
  background:rgba(255,61,90,0.04);
}
</style>
