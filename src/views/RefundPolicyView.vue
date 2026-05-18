<template>
  <main style="padding-top:72px; min-height:100vh;">
    <v-container style="max-width:900px;" class="py-16">

      <!-- Header -->
      <div class="policy-header mb-12 fade-up">
        <v-chip color="success" size="small" class="mb-5 font-weight-bold">
          <v-icon start size="14">mdi-cash-refund</v-icon> Refund Policy
        </v-chip>
        <h1 class="display-font text-h3 font-weight-bold mb-4">Refund & Cancellation Policy</h1>
        <p class="text-body-1" style="opacity:0.65; line-height:1.8; max-width:600px;">
          We believe booking tickets should feel risk-free. Here's exactly how refunds work at TicketVault — no small print, no surprises.
        </p>
        <div class="d-flex flex-wrap gap-4 mt-6 text-caption" style="opacity:0.45;">
          <span><v-icon size="14" class="mr-1">mdi-calendar</v-icon>Last updated: 1 May 2025</span>
          <span><v-icon size="14" class="mr-1">mdi-file-document-outline</v-icon>Version 3.2</span>
        </div>
      </div>

      <!-- TL;DR summary cards -->
      <v-row class="mb-12">
        <v-col v-for="(s, i) in tldr" :key="s.title" cols="12" sm="4" :class="`fade-up fade-up-delay-${i+1}`">
          <v-card class="tldr-card pa-5 h-100 text-center" :style="`--tldr-color:${s.color};`" rounded="xl">
            <v-icon :color="s.color" size="32" class="mb-3">{{ s.icon }}</v-icon>
            <h3 class="display-font text-body-1 font-weight-bold mb-2">{{ s.title }}</h3>
            <p class="text-body-2" style="opacity:0.65; line-height:1.65;">{{ s.desc }}</p>
          </v-card>
        </v-col>
      </v-row>

      <!-- Policy sections -->
      <div class="policy-body fade-up">

        <section v-for="section in sections" :key="section.heading" class="policy-section mb-12">
          <div class="d-flex align-center gap-3 mb-4">
            <div class="policy-icon-wrap" :style="`background:${section.color}18;`">
              <v-icon :color="section.color" size="20">{{ section.icon }}</v-icon>
            </div>
            <h2 class="display-font text-h5 font-weight-bold">{{ section.heading }}</h2>
          </div>

          <div v-for="block in section.blocks" :key="block.sub || block.text" class="mb-6">
            <h3 v-if="block.sub" class="display-font text-body-1 font-weight-bold mb-2" style="opacity:0.85;">{{ block.sub }}</h3>
            <p v-if="block.text" class="text-body-2 mb-3" style="opacity:0.72; line-height:1.9;">{{ block.text }}</p>
            <ul v-if="block.list" class="policy-list mb-3">
              <li v-for="item in block.list" :key="item" class="text-body-2 mb-2" style="opacity:0.72; line-height:1.8;">{{ item }}</li>
            </ul>
            <v-alert v-if="block.alert" :type="block.alertType || 'info'" variant="tonal" density="compact" rounded="lg" class="text-body-2">
              {{ block.alert }}
            </v-alert>
          </div>

          <v-divider style="border-color:rgba(255,255,255,0.06);" />
        </section>

        <!-- Refund timeline table -->
        <section class="mb-12">
          <div class="d-flex align-center gap-3 mb-6">
            <div class="policy-icon-wrap" style="background:rgba(255,184,0,0.12);">
              <v-icon color="warning" size="20">mdi-timeline-clock</v-icon>
            </div>
            <h2 class="display-font text-h5 font-weight-bold">Refund Processing Times</h2>
          </div>
          <v-table class="refund-table" rounded="xl">
            <thead>
              <tr>
                <th class="text-left font-weight-bold">Payment Method</th>
                <th class="text-left font-weight-bold">Refund Timeline</th>
                <th class="text-left font-weight-bold">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in refundTimeline" :key="row.method">
                <td class="font-weight-medium">{{ row.method }}</td>
                <td>
                  <v-chip :color="row.fast ? 'success' : 'warning'" size="x-small" variant="tonal" class="font-weight-bold">
                    {{ row.timeline }}
                  </v-chip>
                </td>
                <td class="text-body-2" style="opacity:0.6;">{{ row.note }}</td>
              </tr>
            </tbody>
          </v-table>
        </section>

      </div>

      <!-- CTA -->
      <v-card class="refund-cta-card" rounded="2xl">
        <div class="refund-cta-bg" />
        <div class="pa-8 pa-md-12 d-flex flex-column flex-md-row align-center gap-6" style="position:relative; z-index:1;">
          <div class="flex-grow-1">
            <h2 class="display-font text-h5 font-weight-bold mb-2">Need to Request a Refund?</h2>
            <p class="text-body-2 mb-0" style="opacity:0.65; line-height:1.75;">
              Go to My Tickets in the app, select your ticket, and tap "Request Refund". If you need help, our support team is standing by.
            </p>
          </div>
          <div class="d-flex flex-wrap gap-3 flex-shrink-0">
            <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-8" to="/help">
              <v-icon start>mdi-help-circle-outline</v-icon> Help Center
            </v-btn>
            <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color:rgba(255,255,255,0.2);" to="/contact">
              Contact Support
            </v-btn>
          </div>
        </div>
      </v-card>

    </v-container>
  </main>
</template>

<script setup>
const tldr = [
  { icon:'mdi-calendar-check', color:'#00E676', title:'7-Day Window',     desc:'Most events allow refunds up to 7 days before the event date.' },
  { icon:'mdi-shield-check',   color:'#00E5FF', title:'Always Refunded',   desc:'If an event is cancelled by the organiser, you\'re always fully refunded.' },
  { icon:'mdi-lightning-bolt', color:'#FFB800', title:'Fast Processing',   desc:'Refunds are processed within 3–10 business days to your original method.' },
]

const sections = [
  {
    heading:'Standard Refund Policy', icon:'mdi-file-document-outline', color:'#00E676',
    blocks: [
      { sub:'Eligible Events', text:'Most events on TicketVault offer a refund window set by the organiser. This window is always displayed prominently on the event page before purchase. When a refund window is available, you may request a full refund minus any booking fees within that window.' },
      { sub:'How to Request', list:['Open the TicketVault app or website','Go to My Tickets','Select the ticket you wish to refund','Tap or click "Request Refund"','Confirm your request — done!'] },
      { sub:'Non-Refundable Events', text:'Some events are marked as non-refundable. This is always disclosed on the event page before you purchase. Non-refundable tickets may still be eligible for transfer to another person.', alert:'Tip: You can always transfer a non-refundable ticket to a friend or family member via the Transfer feature.', alertType:'info' },
    ],
  },
  {
    heading:'Cancelled & Postponed Events', icon:'mdi-calendar-remove', color:'#FF3D5A',
    blocks: [
      { sub:'Event Cancellation', text:'If an event organiser cancels an event, every ticket holder is entitled to a full refund — including all booking fees and applicable taxes. We will notify you by email and begin the refund process automatically within 3 business days. You do not need to take any action.' },
      { sub:'Event Postponement', text:'If an event is postponed (rescheduled to a new date), your ticket remains valid for the new date. You will be notified by email with the new details. If you cannot attend the new date, you may request a full refund within 14 days of the postponement announcement.' },
      { alert:'In the event of cancellation, refunds are always 100% including all fees — no exceptions.', alertType:'success' },
    ],
  },
  {
    heading:'Partial Refunds & Exceptions', icon:'mdi-scale-balance', color:'#7B61FF',
    blocks: [
      { sub:'Partial Attendance', text:'If you leave an event early or are unable to attend part of a multi-day event, no partial refund is available unless the organiser specifically offers this policy.' },
      { sub:'Force Majeure', text:'Events cancelled due to circumstances beyond the organiser\'s control (extreme weather, government orders, acts of nature) are still eligible for a full refund under our standard cancellation policy. TicketVault absorbs the booking fee in these circumstances.' },
      { sub:'Duplicate Purchases', text:'If you accidentally purchase the same ticket twice for the same event, contact our support team within 24 hours and we\'ll refund the duplicate purchase in full, no questions asked.' },
    ],
  },
]

const refundTimeline = [
  { method:'Visa / Mastercard',          timeline:'5–7 business days', fast:false, note:'Processed by your card issuer after we initiate' },
  { method:'American Express',           timeline:'5–10 business days',fast:false, note:'AmEx processing times may vary' },
  { method:'FPX (Online Banking)',        timeline:'3–5 business days', fast:true,  note:'Returned to the originating bank account' },
  { method:'GrabPay',                    timeline:'1–3 business days', fast:true,  note:'Credited to your GrabPay wallet' },
  { method:'Touch \'n Go eWallet',        timeline:'1–3 business days', fast:true,  note:'Credited to your TnG wallet' },
  { method:'Bank Transfer',              timeline:'3–5 business days', fast:true,  note:'Returned to the originating account' },
]
</script>

<style scoped>
.policy-header { padding-top: 16px; }
.tldr-card {
  border:1px solid rgba(255,255,255,0.06);
  background:rgba(255,255,255,0.02) !important;
}
.tldr-card:hover { border-color:color-mix(in srgb,var(--tldr-color) 30%,transparent); }

.policy-icon-wrap { width:40px; height:40px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.policy-list { padding-left:20px; }
.policy-list li::marker { color:rgb(var(--v-theme-primary)); }

.refund-table { border:1px solid rgba(255,255,255,0.06) !important; border-radius:16px; overflow:hidden; }
.refund-table thead tr { background:rgba(255,255,255,0.03); }
.refund-table th, .refund-table td { padding:14px 16px !important; border-bottom:1px solid rgba(255,255,255,0.05) !important; }

.refund-cta-card { position:relative; overflow:hidden; background:rgb(var(--v-theme-surface-variant)) !important; border:1px solid rgba(255,255,255,0.07); }
.refund-cta-bg { position:absolute; inset:0; background:radial-gradient(ellipse 70% 80% at 0% 50%, rgba(0,230,118,0.08) 0%, transparent 60%); }
</style>
