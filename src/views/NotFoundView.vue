<template>
  <main style="padding-top: 72px; min-height: 100vh; display: flex; align-items: center;">
    <v-container style="max-width: 700px;" class="py-20 text-center">
      <div class="not-found-bg" />
      <div style="position: relative; z-index: 1;">
        <p class="display-font not-found-num gradient-text mb-2">404</p>
        <h1 class="display-font text-h4 font-weight-bold mb-4">Page Not Found</h1>
        <p class="text-body-1 mb-10" style="opacity: 0.55; line-height: 1.8; max-width: 400px; margin: 0 auto 2.5rem;">
          Looks like this page sold out — or never existed. Let's get you back to the good stuff.
        </p>
        <div class="d-flex justify-center flex-wrap gap-3">
          <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-10" to="/">
            <v-icon start>mdi-home-outline</v-icon> Go Home
          </v-btn>
          <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-10" style="border-color:rgba(255,255,255,0.2);" to="/events">
            <v-icon start>mdi-calendar-blank-outline</v-icon> Browse Events
          </v-btn>
        </div>
      </div>
    </v-container>
  </main>
</template>

<style scoped>
.not-found-num {
  font-size: clamp(7rem, 20vw, 14rem);
  font-weight: 800;
  line-height: 1;
  opacity: 0.15;
}
.not-found-bg {
  position: fixed; inset: 0;
  background: radial-gradient(ellipse 60% 60% at 50% 40%, rgba(255,61,90,0.07) 0%, transparent 70%);
  pointer-events: none;
}
</style>
