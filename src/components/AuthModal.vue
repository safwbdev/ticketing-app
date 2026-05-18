<template>
  <v-dialog
    :model-value="authStore.modalOpen"
    max-width="480"
    :scrim-opacity="0.65"
    persistent
    @update:model-value="val => { if (!val) authStore.closeModal() }"
  >
    <v-card class="auth-card" rounded="2xl" style="overflow: hidden;">

      <!-- Decorative background -->
      <div class="auth-bg" />

      <!-- Close button -->
      <v-btn
        icon="mdi-close"
        variant="text"
        size="small"
        class="auth-close"
        @click="authStore.closeModal()"
      />

      <!-- Logo -->
      <div class="d-flex flex-column align-center pt-10 pb-6 px-8" style="position: relative; z-index: 1;">
        <div class="auth-logo-wrap mb-3">
          <v-icon color="primary" size="28">mdi-ticket-confirmation</v-icon>
        </div>
        <p class="display-font text-h6 font-weight-bold mb-0">
          Ticket<span class="text-primary">Vault</span>
        </p>
      </div>

      <!-- Tab switcher -->
      <div class="auth-tabs mx-8 mb-6" style="position: relative; z-index: 1;">
        <div class="tab-track">
          <button
            :class="['tab-btn', activeTab === 'signin' ? 'tab-active' : '']"
            @click="switchTab('signin')"
          >
            Sign In
          </button>
          <button
            :class="['tab-btn', activeTab === 'signup' ? 'tab-active' : '']"
            @click="switchTab('signup')"
          >
            Create Account
          </button>
        </div>
      </div>

      <!-- Form area -->
      <div class="px-8 pb-8" style="position: relative; z-index: 1;">

        <transition name="form-fade" mode="out-in">

          <!-- ── SIGN IN ── -->
          <div v-if="activeTab === 'signin' && !forgotMode" key="signin">
            <p class="text-body-2 mb-6" style="opacity: 0.55; line-height: 1.7;">
              Welcome back. Sign in to access your tickets and upcoming events.
            </p>

            <!-- Social sign in -->
            <div class="d-flex gap-3 mb-5">
              <v-btn
                v-for="social in socials"
                :key="social.label"
                variant="outlined"
                size="large"
                rounded="lg"
                class="flex-grow-1 social-btn"
                style="border-color: rgba(255,255,255,0.12);"
                :loading="loading"
                @click="socialAuth(social.label)"
              >
                <v-icon :color="social.color" size="18" class="mr-2">{{ social.icon }}</v-icon>
                <span class="text-caption font-weight-bold">{{ social.label }}</span>
              </v-btn>
            </div>

            <!-- Divider -->
            <div class="d-flex align-center gap-3 mb-5">
              <v-divider style="border-color: rgba(255,255,255,0.08);" />
              <span class="text-caption" style="opacity: 0.35; white-space: nowrap;">or continue with email</span>
              <v-divider style="border-color: rgba(255,255,255,0.08);" />
            </div>

            <!-- Email -->
            <v-text-field
              v-model="signin.email"
              label="Email address"
              type="email"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              hide-details="auto"
              class="mb-3"
              prepend-inner-icon="mdi-email-outline"
              :error-messages="errors.email"
              @keyup.enter="handleSignIn"
            />

            <!-- Password -->
            <v-text-field
              v-model="signin.password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              hide-details="auto"
              class="mb-1"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              :error-messages="errors.password"
              @click:append-inner="showPassword = !showPassword"
              @keyup.enter="handleSignIn"
            />

            <div class="d-flex justify-space-between align-center mb-5 mt-3">
              <v-checkbox
                v-model="signin.remember"
                label="Remember me"
                density="compact"
                hide-details
                color="primary"
              />
              <button class="forgot-link text-caption" @click="forgotMode = true">
                Forgot password?
              </button>
            </div>

            <v-alert
              v-if="errors.general"
              type="error"
              variant="tonal"
              density="compact"
              rounded="lg"
              class="mb-4 text-body-2"
            >
              {{ errors.general }}
            </v-alert>

            <v-btn
              color="primary"
              size="x-large"
              block
              rounded="lg"
              class="font-weight-bold mb-4"
              :loading="loading"
              @click="handleSignIn"
            >
              <v-icon start>mdi-login</v-icon> Sign In
            </v-btn>

            <p class="text-center text-caption" style="opacity: 0.4;">
              <v-icon size="12" class="mr-1">mdi-shield-check</v-icon>
              Secured with 256-bit SSL encryption
            </p>
          </div>

          <!-- ── FORGOT PASSWORD ── -->
          <div v-else-if="forgotMode" key="forgot">
            <v-btn
              variant="text"
              size="small"
              prepend-icon="mdi-arrow-left"
              class="mb-4 px-0"
              style="opacity: 0.6;"
              @click="forgotMode = false"
            >
              Back to sign in
            </v-btn>
            <h2 class="display-font text-h6 font-weight-bold mb-2">Reset your password</h2>
            <p class="text-body-2 mb-6" style="opacity: 0.55; line-height: 1.7;">
              Enter your email and we'll send you a reset link. Check spam if it doesn't arrive.
            </p>
            <v-text-field
              v-model="resetEmail"
              label="Email address"
              type="email"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              hide-details
              class="mb-4"
              prepend-inner-icon="mdi-email-outline"
            />
            <v-alert v-if="resetSent" type="success" variant="tonal" density="compact" rounded="lg" class="mb-4 text-body-2">
              Reset link sent! Check your inbox.
            </v-alert>
            <v-btn
              color="primary"
              size="x-large"
              block
              rounded="lg"
              class="font-weight-bold"
              :loading="loading"
              @click="handleReset"
            >
              <v-icon start>mdi-send</v-icon> Send Reset Link
            </v-btn>
          </div>

          <!-- ── SIGN UP ── -->
          <div v-else-if="activeTab === 'signup'" key="signup">
            <p class="text-body-2 mb-5" style="opacity: 0.55; line-height: 1.7;">
              Join 2.4 million fans. Create your account in seconds.
            </p>

            <!-- Social sign up -->
            <div class="d-flex gap-3 mb-5">
              <v-btn
                v-for="social in socials"
                :key="social.label"
                variant="outlined"
                size="large"
                rounded="lg"
                class="flex-grow-1 social-btn"
                style="border-color: rgba(255,255,255,0.12);"
                :loading="loading"
                @click="socialAuth(social.label)"
              >
                <v-icon :color="social.color" size="18" class="mr-2">{{ social.icon }}</v-icon>
                <span class="text-caption font-weight-bold">{{ social.label }}</span>
              </v-btn>
            </div>

            <div class="d-flex align-center gap-3 mb-5">
              <v-divider style="border-color: rgba(255,255,255,0.08);" />
              <span class="text-caption" style="opacity: 0.35; white-space: nowrap;">or with email</span>
              <v-divider style="border-color: rgba(255,255,255,0.08);" />
            </div>

            <v-row no-gutters class="gap-3 mb-3">
              <v-col>
                <v-text-field
                  v-model="signup.firstName"
                  label="First name"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  hide-details
                  prepend-inner-icon="mdi-account-outline"
                />
              </v-col>
              <v-col>
                <v-text-field
                  v-model="signup.lastName"
                  label="Last name"
                  variant="outlined"
                  density="comfortable"
                  rounded="lg"
                  hide-details
                />
              </v-col>
            </v-row>

            <v-text-field
              v-model="signup.email"
              label="Email address"
              type="email"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              hide-details="auto"
              class="mb-3"
              prepend-inner-icon="mdi-email-outline"
              :error-messages="errors.signupEmail"
            />
            <v-text-field
              v-model="signup.password"
              label="Create a password"
              :type="showPassword ? 'text' : 'password'"
              variant="outlined"
              density="comfortable"
              rounded="lg"
              hide-details
              class="mb-2"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              @click:append-inner="showPassword = !showPassword"
            />

            <!-- Password strength -->
            <div v-if="signup.password" class="mb-3">
              <div class="d-flex gap-1 mb-1">
                <div
                  v-for="i in 4"
                  :key="i"
                  class="strength-bar"
                  :style="`background: ${i <= passwordStrength.score ? passwordStrength.color : 'rgba(255,255,255,0.08)'};`"
                />
              </div>
              <p class="text-caption" :style="`color: ${passwordStrength.color}; opacity: 0.9;`">
                {{ passwordStrength.label }}
              </p>
            </div>

            <v-checkbox
              v-model="signup.agreed"
              density="compact"
              hide-details
              color="primary"
              class="mb-4"
            >
              <template #label>
                <span class="text-caption" style="opacity: 0.65;">
                  I agree to the
                  <router-link to="/terms" class="text-primary" @click="authStore.closeModal()">Terms of Service</router-link>
                  and
                  <router-link to="/privacy" class="text-primary" @click="authStore.closeModal()">Privacy Policy</router-link>
                </span>
              </template>
            </v-checkbox>

            <v-alert v-if="errors.signup" type="error" variant="tonal" density="compact" rounded="lg" class="mb-4 text-body-2">
              {{ errors.signup }}
            </v-alert>
            <v-alert v-if="signupSuccess" type="success" variant="tonal" density="compact" rounded="lg" class="mb-4 text-body-2">
              <strong>Account created!</strong> Welcome to TicketVault 🎉
            </v-alert>

            <v-btn
              color="primary"
              size="x-large"
              block
              rounded="lg"
              class="font-weight-bold mb-4"
              :loading="loading"
              :disabled="!signup.agreed"
              @click="handleSignUp"
            >
              <v-icon start>mdi-account-plus</v-icon> Create Account
            </v-btn>

            <p class="text-center text-caption" style="opacity: 0.4;">
              <v-icon size="12" class="mr-1">mdi-shield-check</v-icon>
              Secured with 256-bit SSL encryption
            </p>
          </div>

        </transition>
      </div>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores'

const authStore = useAuthStore()

const activeTab     = ref('signin')
const forgotMode    = ref(false)
const showPassword  = ref(false)
const loading       = ref(false)
const resetSent     = ref(false)
const signupSuccess = ref(false)
const resetEmail    = ref('')

const signin = ref({ email: '', password: '', remember: false })
const signup = ref({ firstName: '', lastName: '', email: '', password: '', agreed: false })
const errors = ref({})

const socials = [
  { label: 'Google', icon: 'mdi-google', color: '#EA4335' },
  { label: 'Apple',  icon: 'mdi-apple',  color: '#ffffff'  },
]

function switchTab(tab) {
  activeTab.value     = tab
  forgotMode.value    = false
  errors.value        = {}
  signupSuccess.value = false
  resetSent.value     = false
}

// Password strength
const passwordStrength = computed(() => {
  const p = signup.value.password
  if (!p) return { score: 0, label: '', color: '' }
  let score = 0
  if (p.length >= 8)           score++
  if (/[A-Z]/.test(p))        score++
  if (/[0-9]/.test(p))        score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  const levels = [
    { label: 'Too weak',    color: '#FF3D5A' },
    { label: 'Weak',        color: '#FF8C42' },
    { label: 'Fair',        color: '#FFB800' },
    { label: 'Strong',      color: '#00E676' },
    { label: 'Very strong', color: '#00E5FF' },
  ]
  return { score, ...levels[score] }
})

// Validation
function validateSignIn() {
  errors.value = {}
  if (!signin.value.email || !signin.value.email.includes('@'))
    errors.value.email = 'Enter a valid email address'
  if (!signin.value.password || signin.value.password.length < 6)
    errors.value.password = 'Password must be at least 6 characters'
  return !Object.keys(errors.value).length
}

function validateSignUp() {
  errors.value = {}
  if (!signup.value.email || !signup.value.email.includes('@'))
    errors.value.signupEmail = 'Enter a valid email address'
  if (!signup.value.password || signup.value.password.length < 8)
    errors.value.signup = 'Password must be at least 8 characters'
  if (!signup.value.agreed)
    errors.value.signup = 'You must agree to the terms to continue'
  return !Object.keys(errors.value).length
}

// Handlers
async function handleSignIn() {
  if (!validateSignIn()) return
  loading.value = true
  errors.value  = {}
  await new Promise(r => setTimeout(r, 900))
  loading.value = false
  // Call authStore.login with the user object — closes modal and sets isLoggedIn
  authStore.login({
    email:     signin.value.email,
    firstName: signin.value.email.split('@')[0],
    name:      signin.value.email.split('@')[0],
  })
  // Reset form
  signin.value = { email: '', password: '', remember: false }
}

async function handleSignUp() {
  if (!validateSignUp()) return
  loading.value = true
  errors.value  = {}
  await new Promise(r => setTimeout(r, 1200))
  loading.value       = false
  signupSuccess.value = true
  authStore.login({
    email:     signup.value.email,
    firstName: signup.value.firstName || signup.value.email.split('@')[0],
    name:      `${signup.value.firstName} ${signup.value.lastName}`.trim() || signup.value.email.split('@')[0],
  })
}

async function handleReset() {
  if (!resetEmail.value || !resetEmail.value.includes('@')) return
  loading.value = true
  await new Promise(r => setTimeout(r, 800))
  loading.value   = false
  resetSent.value = true
}

async function socialAuth(provider) {
  loading.value = true
  await new Promise(r => setTimeout(r, 700))
  loading.value = false
  authStore.login({
    email:     `user@${provider.toLowerCase()}.com`,
    firstName: 'Demo',
    name:      `${provider} User`,
    provider,
  })
}
</script>

<style scoped>
.auth-card {
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.08);
  position: relative;
}
.auth-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,61,90,0.10) 0%, transparent 60%),
    radial-gradient(ellipse 60% 40% at 100% 100%, rgba(123,97,255,0.07) 0%, transparent 60%);
  pointer-events: none;
}
.auth-close {
  position: absolute !important;
  top: 12px; right: 12px;
  z-index: 10; opacity: 0.5;
}
.auth-close:hover { opacity: 1; }

.auth-logo-wrap {
  width: 52px; height: 52px;
  border-radius: 16px;
  background: rgba(255,61,90,0.12);
  border: 1px solid rgba(255,61,90,0.2);
  display: flex; align-items: center; justify-content: center;
}

.tab-track {
  display: flex;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 12px;
  padding: 4px; gap: 4px;
}
.tab-btn {
  flex: 1; padding: 9px 12px; border-radius: 9px;
  border: none; background: transparent; color: inherit;
  font-family: var(--font-display); font-size: 0.875rem; font-weight: 600;
  cursor: pointer;
  transition: background 200ms ease, color 200ms ease, box-shadow 200ms ease;
  opacity: 0.5;
}
.tab-btn:hover { opacity: 0.8; }
.tab-active {
  background: rgb(var(--v-theme-primary)) !important;
  color: white !important; opacity: 1 !important;
  box-shadow: 0 4px 16px rgba(255,61,90,0.35);
}

.social-btn { transition: border-color 150ms ease, background 150ms ease !important; }
.social-btn:hover {
  border-color: rgba(255,255,255,0.25) !important;
  background: rgba(255,255,255,0.04) !important;
}

.forgot-link {
  background: none; border: none; cursor: pointer;
  color: rgb(var(--v-theme-primary)); font-size: 0.8rem; font-weight: 600;
  opacity: 0.85; transition: opacity 150ms; padding: 0;
}
.forgot-link:hover { opacity: 1; }

.strength-bar { height: 3px; flex: 1; border-radius: 2px; transition: background 300ms ease; }

.form-fade-enter-active, .form-fade-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}
.form-fade-enter-from { opacity: 0; transform: translateY(8px); }
.form-fade-leave-to   { opacity: 0; transform: translateY(-6px); }
</style>
