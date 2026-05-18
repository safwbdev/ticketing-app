<template>
  <main style="padding-top:72px; min-height:100vh;">

    <!-- Hero -->
    <section class="contact-hero section-padding" style="position:relative; overflow:hidden;">
      <div class="contact-hero-bg" />
      <v-container style="max-width:1400px; position:relative; z-index:1;">
        <v-row justify="center" class="text-center">
          <v-col cols="12" md="7">
            <p class="text-overline text-primary mb-2 fade-up" style="letter-spacing:0.14em;">Get in Touch</p>
            <h1 class="display-font contact-headline fade-up fade-up-delay-1 mb-4">
              We'd Love to <span class="gradient-text">Hear from You.</span>
            </h1>
            <p class="text-body-1 fade-up fade-up-delay-2" style="opacity:0.65; line-height:1.8; max-width:480px; margin:0 auto;">
              Whether you have a question, a partnership idea, or just want to say hi — our team is here and ready.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <v-container style="max-width:1200px;" class="py-12">
      <v-row>

        <!-- Contact form -->
        <v-col cols="12" md="7" class="mb-10 mb-md-0">
          <h2 class="display-font text-h5 font-weight-bold mb-2">Send a Message</h2>
          <p class="text-body-2 mb-6" style="opacity:0.55;">We'll get back to you within 4 business hours.</p>

          <v-card class="form-card pa-7" rounded="xl">
            <v-row>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.firstName" label="First Name" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.lastName" label="Last Name" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.email" label="Email Address" type="email" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="form.phone" label="Phone (optional)" variant="outlined" density="comfortable" rounded="lg" hide-details class="mb-4" />
              </v-col>
              <v-col cols="12">
                <v-select
                  v-model="form.topic"
                  :items="topics"
                  label="Topic"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  hide-details
                  class="mb-4"
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="form.message"
                  label="Your message"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  hide-details
                  rows="5"
                  class="mb-6"
                />
              </v-col>
            </v-row>

            <v-btn color="primary" size="x-large" block rounded="lg" class="font-weight-bold" :loading="sending" @click="send">
              <v-icon start>mdi-send</v-icon> Send Message
            </v-btn>

            <v-alert v-if="sent" type="success" variant="tonal" density="compact" rounded="lg" class="mt-4">
              Message sent! We'll be in touch within 4 business hours.
            </v-alert>
          </v-card>
        </v-col>

        <!-- Sidebar -->
        <v-col cols="12" md="5" class="pl-md-10">
          <!-- Contact channels -->
          <h2 class="display-font text-h6 font-weight-bold mb-5">Other Ways to Reach Us</h2>
          <div class="d-flex flex-column gap-3 mb-10">
            <v-card
              v-for="ch in channels"
              :key="ch.label"
              class="channel-card glass-card pa-4 d-flex align-center gap-4"
              rounded="xl"
              :href="ch.href"
            >
              <div class="ch-icon-wrap flex-shrink-0" :style="`background:${ch.color}18;`">
                <v-icon :color="ch.color" size="22">{{ ch.icon }}</v-icon>
              </div>
              <div>
                <p class="text-body-2 font-weight-bold mb-0">{{ ch.label }}</p>
                <p class="text-caption mb-0" style="opacity:0.5;">{{ ch.detail }}</p>
              </div>
              <v-spacer />
              <v-icon size="14" style="opacity:0.3;">mdi-open-in-new</v-icon>
            </v-card>
          </div>

          <!-- Office -->
          <h2 class="display-font text-h6 font-weight-bold mb-5">Our Office</h2>
          <v-card class="office-card glass-card" rounded="xl" style="overflow:hidden;">
            <v-img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=75"
              cover
              height="180"
              gradient="to bottom, transparent 50%, rgba(18,18,26,0.95) 100%"
            />
            <div class="pa-5">
              <p class="display-font text-body-1 font-weight-bold mb-1">TicketVault HQ</p>
              <div class="d-flex flex-column gap-1">
                <span class="text-caption d-flex align-center gap-2" style="opacity:0.6;">
                  <v-icon size="13">mdi-map-marker-outline</v-icon>
                  Level 28, Menara TH Perdana, Jalan Sultan Ismail, 50250 Kuala Lumpur
                </span>
                <span class="text-caption d-flex align-center gap-2" style="opacity:0.6;">
                  <v-icon size="13">mdi-clock-outline</v-icon>
                  Mon–Fri, 9:00 AM – 6:00 PM
                </span>
              </div>
              <v-btn variant="tonal" color="primary" size="small" rounded="lg" class="mt-4" prepend-icon="mdi-directions">
                Get Directions
              </v-btn>
            </div>
          </v-card>

          <!-- Response time note -->
          <v-card class="mt-4 glass-card pa-4 d-flex align-center gap-3" rounded="xl">
            <span class="pulse-dot flex-shrink-0" />
            <div>
              <p class="text-body-2 font-weight-bold mb-0">Support is online</p>
              <p class="text-caption mb-0" style="opacity:0.5;">Average response time: 1h 42min today</p>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

  </main>
</template>

<script setup>
import { ref } from 'vue'

const sending = ref(false)
const sent    = ref(false)
const form    = ref({ firstName:'', lastName:'', email:'', phone:'', topic:null, message:'' })

const topics = ['General Enquiry','Ticket Support','Refund Request','Event Organiser','Partnership','Press & Media','Technical Issue','Other']

const channels = [
  { icon:'mdi-chat-outline',      color:'#FF3D5A', label:'Live Chat',      detail:'Available 9am–11pm daily',     href:'#'  },
  { icon:'mdi-email-outline',     color:'#00E5FF', label:'Email Support',  detail:'help@ticketvault.my',           href:'mailto:help@ticketvault.my' },
  { icon:'mdi-phone-outline',     color:'#00E676', label:'Phone',          detail:'+60 3-2785 9900 · 9am–9pm',    href:'tel:+60327859900' },
  { icon:'mdi-instagram',         color:'#7B61FF', label:'Instagram',      detail:'@ticketvault.my',               href:'#'  },
]

async function send() {
  sending.value = true
  await new Promise(r => setTimeout(r, 1400))
  sending.value = false
  sent.value    = true
}
</script>

<style scoped>
.contact-hero { background:rgba(255,255,255,0.005); }
.contact-hero-bg {
  position:absolute; inset:0;
  background:radial-gradient(ellipse 70% 60% at 50% 0%, rgba(255,61,90,0.08) 0%, transparent 60%);
}
.contact-headline { font-size:clamp(2rem,5vw,3.5rem); font-weight:800; line-height:1.1; }

.form-card {
  background:rgb(var(--v-theme-surface)) !important;
  border:1px solid rgba(255,255,255,0.07);
}

.channel-card {
  border:1px solid rgba(255,255,255,0.06);
  text-decoration:none !important;
  color:inherit !important;
  transition:transform 180ms ease, border-color 180ms ease;
}
.channel-card:hover { transform:translateX(4px); border-color:rgba(255,255,255,0.14); }
.ch-icon-wrap { width:42px; height:42px; border-radius:12px; display:flex; align-items:center; justify-content:center; }

.office-card { border:1px solid rgba(255,255,255,0.06); }
</style>
