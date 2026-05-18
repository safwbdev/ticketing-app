<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Hero -->
    <section class="about-hero section-padding noise-overlay" style="position: relative;">
      <div class="about-hero-bg" />
      <v-container style="max-width: 1400px; position: relative; z-index: 1;">
        <v-row align="center">
          <v-col cols="12" md="6" class="mb-10 mb-md-0">
            <v-chip color="primary" size="small" class="mb-5 font-weight-bold ">
              <v-icon start size="14">mdi-heart</v-icon> Our Story
            </v-chip>
            <h1 class="display-font about-headline mb-5">
              We Believe Live<br />
              <span class="gradient-text">Moments Matter.</span>
            </h1>
            <p class="text-body-1 mb-8" style="opacity: 0.7; line-height: 1.8; max-width: 480px;">
              TicketVault was born out of frustration — clunky apps, hidden fees, fake tickets. We set out to build the ticketing platform we always wished existed: fast, beautiful, and 100% trustworthy.
            </p>
            <div class="d-flex flex-wrap gap-3 ">
              <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-8" to="/events">
                Explore Events
              </v-btn>
              <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-8" style="border-color: rgba(255,255,255,0.2);">
                <v-icon start>mdi-play-circle-outline</v-icon> Watch Story
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-flex justify-center justify-md-end">
            <div class="about-hero-visual ">
              <div class="hero-stat-card glass-card glow-border pa-6 mb-4">
                <div class="d-flex align-center gap-4">
                  <div class="stat-icon-block" style="background: rgba(255,61,90,0.12);">
                    <v-icon color="primary" size="28">mdi-ticket-confirmation</v-icon>
                  </div>
                  <div>
                    <p class="display-font text-h4 font-weight-bold mb-0">2.4M+</p>
                    <p class="text-body-2 mb-0" style="opacity: 0.55;">Tickets sold since 2021</p>
                  </div>
                </div>
              </div>
              <v-row no-gutters class="gap-3">
                <v-col>
                  <div class="mini-stat-card glass-card pa-4 text-center">
                    <p class="display-font text-h5 font-weight-bold text-secondary mb-0">340+</p>
                    <p class="text-caption mb-0" style="opacity: 0.5;">Venue Partners</p>
                  </div>
                </v-col>
                <v-col>
                  <div class="mini-stat-card glass-card pa-4 text-center">
                    <p class="display-font text-h5 font-weight-bold text-accent mb-0">98%</p>
                    <p class="text-caption mb-0" style="opacity: 0.5;">Satisfaction</p>
                  </div>
                </v-col>
                <v-col>
                  <div class="mini-stat-card glass-card pa-4 text-center">
                    <p class="display-font text-h5 font-weight-bold text-success mb-0">0</p>
                    <p class="text-caption mb-0" style="opacity: 0.5;">Fraud Incidents</p>
                  </div>
                </v-col>
              </v-row>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Mission & Values -->
    <section class="section-padding values-section">
      <v-container style="max-width: 1400px;">
        <v-row justify="center" class="mb-12">
          <v-col cols="12" md="7" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing: 0.12em;">What Drives Us</p>
            <h2 class="display-font text-h4 font-weight-bold">Our Values</h2>
          </v-col>
        </v-row>
        <v-row>
          <v-col
            v-for="(val, i) in values"
            :key="val.title"
            cols="12"
            sm="6"
            md="3"
            :class="`-delay-${i + 1}`"
          >
            <div class="value-card pa-6 h-100" :style="`--v-color: ${val.color};`">
              <div class="value-icon-wrap mb-5">
                <v-icon :color="val.color" size="26">{{ val.icon }}</v-icon>
              </div>
              <h3 class="display-font text-h6 font-weight-bold mb-2">{{ val.title }}</h3>
              <p class="text-body-2" style="opacity: 0.6; line-height: 1.75;">{{ val.desc }}</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Timeline -->
    <section class="section-padding timeline-section">
      <div class="timeline-bg" />
      <v-container style="max-width: 900px; position: relative; z-index: 1;">
        <v-row justify="center" class="mb-12">
          <v-col cols="12" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing: 0.12em;">The Journey</p>
            <h2 class="display-font text-h4 font-weight-bold">How We Got Here</h2>
          </v-col>
        </v-row>

        <div class="timeline">
          <div
            v-for="(m, i) in milestones"
            :key="m.year"
            :class="['timeline-item', i % 2 === 0 ? 'left' : 'right', `-delay-${Math.min(i+1,4)}`]"
          >
            <div class="timeline-dot" />
            <div class="timeline-content glass-card pa-5">
              <span class="display-font text-h6 font-weight-bold text-primary d-block mb-1">{{ m.year }}</span>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ m.title }}</h3>
              <p class="text-body-2 mb-0" style="opacity: 0.6; line-height: 1.6;">{{ m.desc }}</p>
            </div>
          </div>
        </div>
      </v-container>
    </section>

    <!-- Team -->
    <section class="section-padding">
      <v-container style="max-width: 1400px;">
        <v-row justify="center" class="mb-12">
          <v-col cols="12" md="7" class="text-center">
            <p class="text-overline text-primary mb-2" style="letter-spacing: 0.12em;">The People</p>
            <h2 class="display-font text-h4 font-weight-bold mb-3">Meet the Team</h2>
            <p class="text-body-1" style="opacity: 0.6; line-height: 1.75;">
              A small but mighty crew obsessed with live experiences, great design, and doing right by customers.
            </p>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-col
            v-for="(member, i) in teamMembers"
            :key="member.name"
            cols="12"
            sm="6"
            md="3"
            :class="`-delay-${i + 1}`"
          >
            <v-card class="team-card glass-card text-center pa-6 h-100" rounded="xl">
              <v-avatar
                size="88"
                class="team-avatar mb-4"
              >
                <v-img :src="member.avatar" :alt="member.name" />
              </v-avatar>
              <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ member.name }}</h3>
              <p class="text-caption text-primary font-weight-bold mb-3" style="letter-spacing: 0.04em;">
                {{ member.role }}
              </p>
              <p class="text-body-2 mb-4" style="opacity: 0.6; line-height: 1.7;">{{ member.bio }}</p>
              <v-btn
                icon="mdi-linkedin"
                variant="tonal"
                size="small"
                color="secondary"
                rounded="lg"
                :href="member.linkedin"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Press -->
    <section class="press-section">
      <v-container style="max-width: 1400px;" class="py-12">
        <p class="text-center text-caption text-uppercase mb-8 font-weight-bold" style="opacity: 0.35; letter-spacing: 0.12em;">
          As featured in
        </p>
        <div class="d-flex flex-wrap justify-center align-center gap-8">
          <div
            v-for="p in pressLogos"
            :key="p.name"
            class="press-logo"
          >
            {{ p.logo }}
          </div>
        </div>
      </v-container>
    </section>

    <!-- Join us CTA -->
    <section class="section-padding" style="padding-bottom: 120px;">
      <v-container style="max-width: 1400px;">
        <v-card class="join-card" rounded="2xl">
          <div class="join-bg" />
          <div class="text-center pa-12 pa-md-16" style="position: relative; z-index: 1;">
            <h2 class="display-font text-h3 font-weight-bold mb-4">
              Ready to Experience<br />
              <span class="gradient-text">Something Unforgettable?</span>
            </h2>
            <p class="text-body-1 mb-8 mx-auto" style="opacity: 0.65; max-width: 440px; line-height: 1.75;">
              Join 2.4 million people who've already discovered how good ticketing should feel.
            </p>
            <div class="d-flex justify-center flex-wrap gap-3">
              <v-btn color="primary" size="x-large" rounded="lg" class="font-weight-bold px-12" to="/events">
                <v-icon start>mdi-ticket-confirmation</v-icon>
                Browse Events
              </v-btn>
              <v-btn variant="outlined" size="x-large" rounded="lg" class="font-weight-bold px-10" style="border-color: rgba(255,255,255,0.2);">
                <v-icon start>mdi-email-outline</v-icon>
                Contact Us
              </v-btn>
            </div>
          </div>
        </v-card>
      </v-container>
    </section>

  </main>
</template>

<script setup>
import { teamMembers, milestones, pressLogos } from '@/data/events'

const values = [
  {
    icon: 'mdi-shield-check',
    title: 'Trust First',
    desc:  'Every ticket is blockchain-verified. Zero fraud, zero fakes. Your purchase is always protected.',
    color: '#00E676',
  },
  {
    icon: 'mdi-lightning-bolt',
    title: 'Speed & Simplicity',
    desc:  'Book in under 30 seconds. No dark patterns, no surprise fees, no unnecessary steps.',
    color: '#FFB800',
  },
  {
    icon: 'mdi-palette',
    title: 'Design Obsession',
    desc:  'We sweat every pixel. If it isn\'t beautiful and intuitive, we keep going until it is.',
    color: '#7B61FF',
  },
  {
    icon: 'mdi-account-group',
    title: 'Community',
    desc:  'We\'re building for fans, artists, and venues together — not just optimising for clicks.',
    color: '#FF3D5A',
  },
]
</script>

<style scoped>
/* Hero */
.about-hero { overflow: hidden; }
.about-hero-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 0% 30%, rgba(255,61,90,0.10) 0%, transparent 60%),
    radial-gradient(ellipse 50% 50% at 100% 70%, rgba(123,97,255,0.08) 0%, transparent 60%);
}
.about-headline {
  font-size: clamp(2rem, 5vw, 3.75rem);
  font-weight: 800;
  line-height: 1.1;
}
.about-hero-visual { max-width: 420px; width: 100%; }
.stat-icon-block {
  width: 56px; height: 56px; border-radius: 16px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.mini-stat-card { border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); }

/* Values */
.values-section { background: rgba(255,255,255,0.01); }
.value-card {
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 20px;
  background: rgba(255,255,255,0.02);
  transition: transform 220ms ease, border-color 220ms ease;
}
.value-card:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--v-color) 30%, transparent);
}
.value-icon-wrap {
  width: 54px; height: 54px; border-radius: 14px;
  background: color-mix(in srgb, var(--v-color) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--v-color) 20%, transparent);
  display: flex; align-items: center; justify-content: center;
}

/* Timeline */
.timeline-section { position: relative; overflow: hidden; }
.timeline-bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 60% 80% at 50% 50%, rgba(0,229,255,0.04) 0%, transparent 70%);
}
.timeline {
  position: relative;
  padding: 0 0 0 40px;
}
.timeline::before {
  content: '';
  position: absolute;
  left: 12px;
  top: 0; bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, transparent, rgba(255,61,90,0.4) 15%, rgba(255,61,90,0.4) 85%, transparent);
}
@media (min-width: 600px) {
  .timeline { padding: 0; }
  .timeline::before { left: 50%; transform: translateX(-50%); }
  .timeline-item { width: 45%; margin-bottom: 40px; }
  .timeline-item.left  { margin-right: auto; text-align: right; }
  .timeline-item.right { margin-left: auto; }
}
.timeline-item {
  position: relative;
  margin-bottom: 32px;
}
.timeline-dot {
  position: absolute;
  width: 14px; height: 14px;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary));
  box-shadow: 0 0 12px rgba(255,61,90,0.5);
  top: 20px;
  left: -29px;
}
@media (min-width: 600px) {
  .timeline-dot {
    left: auto;
    right: -32px;
  }
  .timeline-item.right .timeline-dot {
    right: auto;
    left: -32px;
  }
}
.timeline-content {
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
}

/* Team */
.team-card {
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 220ms ease, box-shadow 220ms ease;
}
.team-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.3) !important;
}
.team-avatar {
  border: 3px solid rgba(255,61,90,0.3);
  transition: border-color 220ms ease;
}
.team-card:hover .team-avatar { border-color: rgba(255,61,90,0.7); }

/* Press */
.press-section {
  border-top: 1px solid rgba(255,255,255,0.05);
  border-bottom: 1px solid rgba(255,255,255,0.05);
  background: rgba(255,255,255,0.01);
}
.press-logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 0.08em;
  opacity: 0.22;
  transition: opacity 200ms ease;
}
.press-logo:hover { opacity: 0.55; }

/* Join CTA */
.join-card {
  position: relative; overflow: hidden;
  background: rgb(var(--v-theme-surface-variant)) !important;
  border: 1px solid rgba(255,255,255,0.07);
}
.join-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 70% 80% at 30% 50%, rgba(255,61,90,0.12) 0%, transparent 60%),
    radial-gradient(ellipse 50% 60% at 80% 30%, rgba(0,229,255,0.08) 0%, transparent 60%);
}
</style>
