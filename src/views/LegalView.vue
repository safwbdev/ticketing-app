<template>
  <main style="padding-top:72px; min-height:100vh;">
    <v-container style="max-width:860px;" class="py-16">

      <!-- Header -->
      <div class="legal-header mb-12 fade-up">
        <v-chip :color="page.chipColor" size="small" class="mb-5 font-weight-bold">
          <v-icon start size="14">{{ page.chipIcon }}</v-icon> {{ page.chipLabel }}
        </v-chip>
        <h1 class="display-font text-h3 font-weight-bold mb-4">{{ page.title }}</h1>
        <p class="text-body-1 mb-6" style="opacity:0.65; line-height:1.8; max-width:580px;">{{ page.subtitle }}</p>
        <div class="d-flex flex-wrap gap-4 text-caption" style="opacity:0.4;">
          <span><v-icon size="14" class="mr-1">mdi-calendar</v-icon>Last updated: 1 May 2025</span>
          <span><v-icon size="14" class="mr-1">mdi-file-document-outline</v-icon>{{ page.version }}</span>
        </div>
        <v-divider class="mt-8" style="border-color:rgba(255,255,255,0.07);" />
      </div>

      <!-- Table of contents -->
      <v-card class="toc-card glass-card pa-6 mb-12 fade-up fade-up-delay-1" rounded="xl">
        <p class="display-font text-body-2 font-weight-bold mb-4" style="opacity:0.7; letter-spacing:0.04em;">TABLE OF CONTENTS</p>
        <div class="d-flex flex-wrap gap-x-8 gap-y-1">
          <a
            v-for="(s, i) in page.sections"
            :key="s.heading"
            class="toc-link text-body-2"
            :href="`#section-${i}`"
          >
            {{ i + 1 }}. {{ s.heading }}
          </a>
        </div>
      </v-card>

      <!-- Sections -->
      <div class="fade-up fade-up-delay-2">
        <section
          v-for="(section, i) in page.sections"
          :key="section.heading"
          :id="`section-${i}`"
          class="legal-section mb-12"
        >
          <div class="d-flex align-center gap-3 mb-5">
            <span class="section-number display-font">{{ String(i+1).padStart(2,'0') }}</span>
            <h2 class="display-font text-h5 font-weight-bold">{{ section.heading }}</h2>
          </div>

          <div v-for="(block, j) in section.blocks" :key="j" class="mb-5">
            <h3 v-if="block.sub" class="display-font text-body-1 font-weight-bold mb-2" style="opacity:0.85;">{{ block.sub }}</h3>
            <p v-if="block.text" class="text-body-2 mb-0" style="opacity:0.72; line-height:1.95;">{{ block.text }}</p>
            <ul v-if="block.list" class="legal-list mt-2">
              <li v-for="item in block.list" :key="item" class="text-body-2 mb-2" style="opacity:0.72; line-height:1.8;">{{ item }}</li>
            </ul>
            <v-alert v-if="block.alert" :type="block.alertType || 'info'" variant="tonal" density="compact" rounded="lg" class="mt-3 text-body-2">
              {{ block.alert }}
            </v-alert>
          </div>

          <v-divider style="border-color:rgba(255,255,255,0.05);" />
        </section>
      </div>

      <!-- Contact block -->
      <v-card class="legal-contact glass-card pa-7 text-center fade-up" rounded="xl">
        <v-icon size="36" color="primary" class="mb-3">mdi-email-outline</v-icon>
        <h2 class="display-font text-h6 font-weight-bold mb-2">Questions About This Policy?</h2>
        <p class="text-body-2 mb-5" style="opacity:0.6; line-height:1.75; max-width:400px; margin:0 auto 1.25rem;">
          Contact our legal team at <strong>legal@ticketvault.my</strong> or write to us at our registered address.
        </p>
        <v-btn color="primary" variant="tonal" rounded="lg" class="font-weight-bold" to="/contact">
          <v-icon start>mdi-email</v-icon> Contact Us
        </v-btn>
      </v-card>

    </v-container>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const privacyPage = {
  chipLabel:'Privacy Policy', chipIcon:'mdi-shield-lock-outline', chipColor:'primary',
  title:'Privacy Policy', version:'Version 2.4',
  subtitle:'We take your privacy seriously. This policy explains exactly what data we collect, why we collect it, and how you can control it.',
  sections: [
    {
      heading:'Information We Collect',
      blocks: [
        { sub:'Account Information', text:'When you create a TicketVault account, we collect your name, email address, phone number, and date of birth for age verification purposes.' },
        { sub:'Purchase Data', text:'When you buy tickets, we collect payment information (processed securely by our PCI-DSS compliant payment partners), billing address, and transaction history.' },
        { sub:'Usage Data', text:'We collect information about how you use our platform — pages visited, search queries, events viewed, and features used — to improve our service and personalise your experience.' },
        { sub:'Device & Technical Data', text:'We collect device identifiers, IP address, browser type, and operating system to ensure our platform works correctly and to detect fraud.' },
      ],
    },
    {
      heading:'How We Use Your Information',
      blocks: [
        { list:[
          'To process your ticket purchases and send confirmations',
          'To provide customer support and resolve disputes',
          'To personalise event recommendations based on your interests',
          'To send transactional emails (booking confirmations, reminders)',
          'To send marketing communications (only with your explicit consent)',
          'To detect and prevent fraud and abuse',
          'To comply with legal obligations under Malaysian law',
        ]},
        { alert:'We never sell your personal data to third parties for their own marketing purposes.', alertType:'success' },
      ],
    },
    {
      heading:'Data Sharing',
      blocks: [
        { sub:'Event Organisers', text:'We share your name and ticket details with event organisers for the purpose of verifying your attendance at their event. Organisers are contractually prohibited from using this data for any other purpose.' },
        { sub:'Payment Processors', text:'Your payment details are handled by our certified payment partners (including Stripe, iPay88, and GrabPay). TicketVault never stores raw card numbers.' },
        { sub:'Service Providers', text:'We use third-party services for analytics, cloud infrastructure, and communication. These providers only access data necessary to perform their services and are bound by data processing agreements.' },
      ],
    },
    {
      heading:'Your Rights',
      blocks: [
        { text:'Under the Personal Data Protection Act 2010 (PDPA) and our own commitment to privacy, you have the right to:' },
        { list:[
          'Access the personal data we hold about you',
          'Correct inaccurate personal data',
          'Request deletion of your personal data (subject to legal retention requirements)',
          'Opt out of marketing communications at any time',
          'Lodge a complaint with the relevant data protection authority',
        ]},
        { text:'To exercise any of these rights, contact us at privacy@ticketvault.my or through the Privacy section of your account settings.' },
      ],
    },
    {
      heading:'Data Security',
      blocks: [
        { text:'We use industry-standard security measures including AES-256 encryption for data at rest, TLS 1.3 for data in transit, and regular third-party security audits. Our systems are hosted in ISO 27001-certified data centres in Malaysia and Singapore.' },
        { alert:'If you suspect a security issue with your account, contact our security team immediately at security@ticketvault.my.', alertType:'warning' },
      ],
    },
    {
      heading:'Data Retention',
      blocks: [
        { text:'We retain your account data for as long as your account is active. If you delete your account, we anonymise or delete your personal data within 90 days, except where we are required by law to retain certain records (e.g. financial transaction records, which are retained for 7 years per Malaysian tax law).' },
      ],
    },
    {
      heading:'Contact & Updates',
      blocks: [
        { text:'This policy is reviewed and updated annually, or whenever we make significant changes to our data practices. We will notify you of material changes by email and in-app notification at least 30 days before they take effect.' },
      ],
    },
  ],
}

const termsPage = {
  chipLabel:'Terms of Service', chipIcon:'mdi-file-sign', chipColor:'secondary',
  title:'Terms of Service', version:'Version 4.1',
  subtitle:'By using TicketVault, you agree to these terms. We\'ve written them in plain language to be as clear as possible.',
  sections: [
    {
      heading:'Acceptance of Terms',
      blocks: [
        { text:'By creating a TicketVault account or using our services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use our services.' },
        { text:'You must be at least 18 years old to create an account and purchase tickets. Some events may have additional age restrictions as set by the organiser.' },
      ],
    },
    {
      heading:'Your Account',
      blocks: [
        { sub:'Registration', text:'You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to notify us immediately of any unauthorised use.' },
        { sub:'Accurate Information', text:'You agree to provide accurate, current and complete information during registration and to update it as necessary. Providing false information is grounds for account termination.' },
        { sub:'One Account Per Person', text:'Each person may hold only one TicketVault account. Creating multiple accounts to circumvent restrictions or gain unfair access to ticket allocations is prohibited.' },
      ],
    },
    {
      heading:'Ticket Purchases',
      blocks: [
        { sub:'Binding Purchases', text:'When you complete a ticket purchase, you enter into a binding agreement with the event organiser. TicketVault acts as the authorised agent of the organiser for the purpose of ticket sales.' },
        { sub:'Pricing & Fees', text:'Ticket prices and booking fees are displayed before you confirm your purchase. By completing checkout, you agree to pay the total amount shown including all applicable taxes and fees.' },
        { sub:'Ticket Limits', text:'Event organisers may set per-person purchase limits. Purchasing tickets in excess of stated limits (e.g. by using multiple accounts or automated means) is strictly prohibited and will result in order cancellation without refund.' },
      ],
    },
    {
      heading:'Prohibited Conduct',
      blocks: [
        { text:'You agree not to:' },
        { list:[
          'Resell tickets at prices exceeding face value on any platform',
          'Use automated tools, bots or scripts to purchase tickets',
          'Create fraudulent or misleading listings',
          'Attempt to access or tamper with another user\'s account',
          'Circumvent our fraud detection or security measures',
          'Use our platform for any unlawful purpose',
        ]},
        { alert:'Violations will result in immediate account termination and, where applicable, referral to law enforcement.', alertType:'error' },
      ],
    },
    {
      heading:'Intellectual Property',
      blocks: [
        { text:'All content on the TicketVault platform — including our design, code, brand elements, and written content — is the property of TicketVault Sdn. Bhd. and is protected by Malaysian and international intellectual property law. You may not reproduce, distribute or create derivative works without written permission.' },
      ],
    },
    {
      heading:'Limitation of Liability',
      blocks: [
        { text:'TicketVault is a marketplace and ticketing platform. We are not the organiser of events listed on our platform and are not responsible for event cancellations, changes, or quality of events beyond our control.' },
        { text:'Our liability to you in connection with any transaction shall not exceed the amount you paid for the relevant ticket(s). We are not liable for indirect, consequential or special damages.' },
      ],
    },
    {
      heading:'Governing Law',
      blocks: [
        { text:'These Terms are governed by the laws of Malaysia. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of Kuala Lumpur, Malaysia.' },
      ],
    },
  ],
}

const cookiePage = {
  chipLabel:'Cookie Policy', chipIcon:'mdi-cookie-outline', chipColor:'warning',
  title:'Cookie Policy', version:'Version 1.8',
  subtitle:'We use cookies to make TicketVault work properly and to help us understand how you use our platform.',
  sections: [
    {
      heading:'What Are Cookies?',
      blocks: [
        { text:'Cookies are small text files stored on your device when you visit a website or use a web application. They allow the site to remember your preferences and actions over time, and to distinguish you from other users.' },
      ],
    },
    {
      heading:'Cookies We Use',
      blocks: [
        { sub:'Strictly Necessary Cookies', text:'These cookies are essential for the platform to function. They enable core features like secure login, checkout, and ticket access. You cannot opt out of these — they\'re required for the service to work.' },
        { sub:'Performance & Analytics', text:'We use analytics cookies (including a self-hosted instance of Plausible Analytics) to understand how visitors interact with our platform. This data is anonymised and never shared with advertising networks.' },
        { sub:'Functional Cookies', text:'These cookies remember your preferences — such as your city, preferred categories and notification settings — so you don\'t have to set them every visit.' },
        { sub:'Marketing Cookies', text:'With your consent, we use marketing cookies to show you relevant TicketVault promotions on third-party platforms. You can withdraw consent at any time from our Cookie Preference Centre.' },
      ],
    },
    {
      heading:'Third-Party Cookies',
      blocks: [
        { text:'Some features on our platform embed content from third parties (e.g. map widgets, video embeds). These third parties may set their own cookies subject to their own privacy policies. We minimise third-party cookie use wherever possible.' },
        { list:[
          'Google Maps (venue location display)',
          'YouTube (embedded event preview videos)',
          'Stripe (payment processing — strictly necessary)',
        ]},
      ],
    },
    {
      heading:'Managing Your Cookie Preferences',
      blocks: [
        { text:'You can manage your cookie preferences at any time by clicking "Cookie Settings" in the footer of any page. You can also configure your browser to block or delete cookies, though this may affect the functionality of our platform.' },
        { alert:'Blocking strictly necessary cookies will prevent you from completing purchases and accessing your tickets.', alertType:'warning' },
      ],
    },
    {
      heading:'Policy Updates',
      blocks: [
        { text:'We update this policy when we introduce new cookies or change how existing ones are used. We\'ll notify you of any material changes via an in-app banner. Continued use of TicketVault after notice of changes constitutes acceptance of the updated policy.' },
      ],
    },
  ],
}

const page = computed(() => {
  if (route.path === '/terms') return termsPage
  if (route.path === '/cookies') return cookiePage
  return privacyPage
})
</script>

<style scoped>
.toc-link {
  color:inherit; text-decoration:none; opacity:0.55;
  transition:opacity 150ms ease, color 150ms ease;
  display:block; min-width:200px;
}
.toc-link:hover { opacity:1; color:rgb(var(--v-theme-primary)); }

.section-number {
  font-size:1.5rem; font-weight:800; opacity:0.12; line-height:1; flex-shrink:0;
}
.legal-section { scroll-margin-top:100px; }
.legal-list { padding-left:20px; }
.legal-list li::marker { color:rgb(var(--v-theme-primary)); }

.legal-contact { border:1px solid rgba(255,255,255,0.07); }
.toc-card { border:1px solid rgba(255,255,255,0.07); }
</style>
