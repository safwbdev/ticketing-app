<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Guard: empty cart -->
    <div v-if="!cartStore.items.length && !confirmed" class="text-center py-32">
      <v-icon size="80" style="opacity:0.08;" class="mb-4">mdi-cart-off</v-icon>
      <h2 class="display-font text-h5 mb-4" style="opacity:0.4;">Your cart is empty</h2>
      <v-btn color="primary" rounded="lg" to="/events">Browse Events</v-btn>
    </div>

    <!-- ── CONFIRMATION SCREEN ── -->
    <div v-else-if="confirmed" class="confirmation-screen">
      <div class="confetti-bg" />
      <v-container style="max-width: 680px; position: relative; z-index: 1;" class="py-20 text-center">
        <div class="success-icon-wrap mx-auto mb-6">
          <v-icon color="success" size="42">mdi-check-circle</v-icon>
        </div>
        <v-chip color="success" size="small" class="mb-5 font-weight-bold">
          <v-icon start size="14">mdi-ticket-confirmation</v-icon> Booking Confirmed
        </v-chip>
        <h1 class="display-font text-h3 font-weight-bold mb-4">
          You're all set! <span class="gradient-text">Enjoy the show.</span>
        </h1>
        <p class="text-body-1 mb-3" style="opacity:0.65; line-height:1.8; max-width:480px; margin:0 auto 1rem;">
          Your tickets have been sent to <strong>{{ contactForm.email }}</strong>. Check your inbox (and spam) for the confirmation.
        </p>
        <p class="text-caption mb-8" style="opacity:0.4;">
          Order reference: <strong class="text-primary">{{ orderRef }}</strong>
        </p>

        <!-- Ticket cards -->
        <div class="d-flex flex-column gap-3 mb-10 text-left">
          <v-card
            v-for="item in confirmedItems"
            :key="item.id"
            class="confirmed-ticket glass-card ticket-shape"
            rounded="xl"
          >
            <div class="d-flex pa-5 gap-4">
              <v-img :src="item.image" cover width="72" height="72" rounded="lg" class="flex-shrink-0" />
              <div class="flex-grow-1">
                <h3 class="display-font text-body-1 font-weight-bold mb-1">{{ item.title }}</h3>
                <p class="text-caption mb-1" style="opacity:0.55;">
                  <v-icon size="12" class="mr-1">mdi-calendar</v-icon>{{ item.date }} · {{ item.time }}
                </p>
                <p class="text-caption mb-0" style="opacity:0.55;">
                  <v-icon size="12" class="mr-1">mdi-map-marker</v-icon>{{ item.venue }}, {{ item.city }}
                </p>
              </div>
              <div class="text-right flex-shrink-0">
                <p class="display-font text-body-1 font-weight-bold text-primary mb-1">
                  RM {{ (item.priceFrom * item.qty).toLocaleString() }}
                </p>
                <v-chip size="x-small" color="success" variant="tonal">× {{ item.qty }}</v-chip>
              </div>
            </div>
            <!-- QR code placeholder -->
            <v-divider style="border-style:dashed; border-color:rgba(255,255,255,0.08);" />
            <div class="d-flex align-center justify-space-between pa-4">
              <div>
                <p class="text-caption font-weight-bold mb-0">QR Ticket</p>
                <p class="text-caption mb-0" style="opacity:0.4;">Scan at the gate</p>
              </div>
              <div class="qr-placeholder">
                <v-icon size="40" style="opacity:0.3;">mdi-qrcode</v-icon>
              </div>
            </div>
          </v-card>
        </div>

        <!-- Actions -->
        <div class="d-flex flex-wrap justify-center gap-3 mb-6">
          <v-btn color="primary" size="large" rounded="lg" class="font-weight-bold px-10" prepend-icon="mdi-download">
            Download Tickets
          </v-btn>
          <v-btn variant="outlined" size="large" rounded="lg" class="font-weight-bold px-10" style="border-color:rgba(255,255,255,0.2);" prepend-icon="mdi-share-variant">
            Share
          </v-btn>
        </div>
        <v-btn variant="text" to="/events" class="font-weight-medium" style="opacity:0.5;">
          Discover more events →
        </v-btn>
      </v-container>
    </div>

    <!-- ── CHECKOUT FLOW ── -->
    <template v-else>
      <v-container style="max-width: 1100px;" class="py-10">

        <!-- Header -->
        <div class="d-flex align-center gap-3 mb-8">
          <v-btn icon="mdi-arrow-left" variant="text" size="small" @click="step > 1 ? step-- : $router.push('/cart')" />
          <div>
            <h1 class="display-font text-h4 font-weight-bold mb-0">Checkout</h1>
            <p class="text-caption mb-0" style="opacity:0.4;">
              <v-icon size="12" class="mr-1">mdi-shield-check</v-icon>Secured · SSL encrypted
            </p>
          </div>
        </div>

        <!-- Step progress -->
        <div class="step-progress mb-10">
          <div class="step-track">
            <div
              v-for="(s, i) in steps"
              :key="s.label"
              :class="['step-item', step > i + 1 ? 'step-done' : '', step === i + 1 ? 'step-active' : '']"
            >
              <div class="step-circle">
                <v-icon v-if="step > i + 1" size="14" color="white">mdi-check</v-icon>
                <span v-else class="step-num">{{ i + 1 }}</span>
              </div>
              <span class="step-label text-caption font-weight-bold">{{ s.label }}</span>
              <div v-if="i < steps.length - 1" class="step-connector" :class="step > i + 1 ? 'connector-done' : ''" />
            </div>
          </div>
        </div>

        <v-row>
          <!-- ── LEFT: Form panels ── -->
          <v-col cols="12" md="7">
            <transition name="step-slide" mode="out-in">

              <!-- STEP 1: Contact -->
              <div v-if="step === 1" key="s1">
                <h2 class="display-font text-h5 font-weight-bold mb-2">Contact Details</h2>
                <p class="text-body-2 mb-6" style="opacity:0.55;">We'll send your tickets and confirmation to these details.</p>

                <!-- Guest / Account toggle -->
                <v-card class="glass-card pa-4 mb-6 d-flex align-center gap-4" rounded="xl"
                  style="border:1px solid rgba(255,255,255,0.07);">
                  <v-icon color="primary" size="22">mdi-account-circle-outline</v-icon>
                  <div class="flex-grow-1">
                    <p class="text-body-2 font-weight-bold mb-0">Checking out as guest</p>
                    <p class="text-caption mb-0" style="opacity:0.45;">
                      <button class="inline-link" @click="authStore.openModal()">Sign in</button>
                      to autofill your details and track your orders
                    </p>
                  </div>
                </v-card>

                <v-row>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="contactForm.firstName"
                      label="First name *"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      :error-messages="contactErrors.firstName"
                      class="mb-3"
                    />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="contactForm.lastName"
                      label="Last name *"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      :error-messages="contactErrors.lastName"
                      class="mb-3"
                    />
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="contactForm.email"
                      label="Email address *"
                      type="email"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      prepend-inner-icon="mdi-email-outline"
                      :error-messages="contactErrors.email"
                      class="mb-3"
                    />
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="contactForm.emailConfirm"
                      label="Confirm email *"
                      type="email"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      prepend-inner-icon="mdi-email-check-outline"
                      :error-messages="contactErrors.emailConfirm"
                      class="mb-3"
                    />
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="contactForm.phone"
                      label="Phone number *"
                      type="tel"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      prepend-inner-icon="mdi-phone-outline"
                      hint="+60 format recommended"
                      persistent-hint
                      :error-messages="contactErrors.phone"
                      class="mb-3"
                    />
                  </v-col>
                </v-row>

                <!-- Attendee details -->
                <div class="mt-2 mb-6">
                  <div class="d-flex align-center gap-2 mb-4">
                    <v-icon size="18" color="primary">mdi-account-group-outline</v-icon>
                    <h3 class="display-font text-body-1 font-weight-bold">Attendee Names</h3>
                  </div>
                  <template v-for="item in cartStore.items" :key="item.id">
                    <p class="text-caption font-weight-bold mb-2" style="opacity:0.55; text-transform:uppercase; letter-spacing:0.08em;">
                      {{ item.title }} ({{ item.qty }}×)
                    </p>
                    <v-text-field
                      v-for="n in item.qty"
                      :key="`${item.id}-${n}`"
                      v-model="attendeeNames[`${item.id}-${n}`]"
                      :label="`Attendee ${n} full name`"
                      variant="outlined"
                      density="compact"
                      rounded="lg"
                      hide-details
                      class="mb-2"
                      prepend-inner-icon="mdi-account-outline"
                    />
                  </template>
                </div>

                <v-btn color="primary" size="x-large" block rounded="lg" class="font-weight-bold" @click="goToStep2">
                  Continue to Payment <v-icon end>mdi-arrow-right</v-icon>
                </v-btn>
              </div>

              <!-- STEP 2: Payment -->
              <div v-else-if="step === 2" key="s2">
                <h2 class="display-font text-h5 font-weight-bold mb-2">Payment</h2>
                <p class="text-body-2 mb-6" style="opacity:0.55;">Choose your preferred payment method.</p>

                <!-- Payment method tabs -->
                <div class="payment-method-grid mb-6">
                  <button
                    v-for="m in paymentMethods"
                    :key="m.value"
                    :class="['payment-method-btn', paymentMethod === m.value ? 'pm-active' : '']"
                    @click="paymentMethod = m.value"
                  >
                    <v-icon size="20" class="mb-1" :color="paymentMethod === m.value ? 'primary' : ''">{{ m.icon }}</v-icon>
                    <span class="text-caption font-weight-bold">{{ m.label }}</span>
                  </button>
                </div>

                <!-- Card form -->
                <transition name="form-fade" mode="out-in">
                  <div v-if="paymentMethod === 'card'" key="card" class="payment-form">
                    <div class="card-preview mb-6" :class="cardFlipped ? 'flipped' : ''">
                      <div class="card-front">
                        <div class="card-chip">
                          <v-icon size="20" color="rgba(255,255,255,0.6)">mdi-credit-card-chip</v-icon>
                        </div>
                        <p class="card-number display-font">{{ formattedCardNumber }}</p>
                        <div class="d-flex justify-space-between align-end">
                          <div>
                            <p class="card-label">Cardholder</p>
                            <p class="card-value">{{ cardForm.name || 'YOUR NAME' }}</p>
                          </div>
                          <div class="text-right">
                            <p class="card-label">Expires</p>
                            <p class="card-value">{{ cardForm.expiry || 'MM/YY' }}</p>
                          </div>
                        </div>
                      </div>
                      <div class="card-back">
                        <div class="card-strip" />
                        <div class="card-cvv-row">
                          <div class="card-cvv-bar" />
                          <div class="cvv-box">
                            <p class="card-label mb-0">CVV</p>
                            <p class="card-value mb-0">{{ cardForm.cvv ? '•'.repeat(cardForm.cvv.length) : '•••' }}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <v-text-field
                      v-model="cardForm.number"
                      label="Card number"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      prepend-inner-icon="mdi-credit-card-outline"
                      :append-inner-icon="cardBrandIcon"
                      maxlength="19"
                      :error-messages="paymentErrors.number"
                      class="mb-3"
                      @input="formatCardNumber"
                    />
                    <v-text-field
                      v-model="cardForm.name"
                      label="Cardholder name"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      prepend-inner-icon="mdi-account-outline"
                      :error-messages="paymentErrors.name"
                      class="mb-3"
                      @input="cardForm.name = cardForm.name.toUpperCase()"
                    />
                    <v-row>
                      <v-col cols="6">
                        <v-text-field
                          v-model="cardForm.expiry"
                          label="MM / YY"
                          variant="outlined"
                          density="comfortable"
                          rounded="lg"
                          maxlength="5"
                          :error-messages="paymentErrors.expiry"
                          class="mb-3"
                          @input="formatExpiry"
                        />
                      </v-col>
                      <v-col cols="6">
                        <v-text-field
                          v-model="cardForm.cvv"
                          label="CVV"
                          type="password"
                          variant="outlined"
                          density="comfortable"
                          rounded="lg"
                          maxlength="4"
                          prepend-inner-icon="mdi-lock-outline"
                          :error-messages="paymentErrors.cvv"
                          class="mb-3"
                          @focus="cardFlipped = true"
                          @blur="cardFlipped = false"
                        />
                      </v-col>
                    </v-row>

                    <!-- Save card -->
                    <v-checkbox
                      v-model="cardForm.saveCard"
                      label="Save card for future purchases"
                      density="compact"
                      hide-details
                      color="primary"
                      class="mb-2"
                    />
                  </div>

                  <!-- FPX -->
                  <div v-else-if="paymentMethod === 'fpx'" key="fpx" class="payment-form">
                    <p class="text-body-2 mb-4" style="opacity:0.6; line-height:1.7;">
                      Select your bank. You'll be redirected to your bank's secure portal to authorise the payment.
                    </p>
                    <v-select
                      v-model="fpxBank"
                      :items="fpxBanks"
                      label="Select your bank"
                      variant="outlined"
                      density="comfortable"
                      rounded="lg"
                      prepend-inner-icon="mdi-bank-outline"
                      :error-messages="paymentErrors.fpx"
                      class="mb-3"
                    />
                    <v-card class="glass-card pa-4 d-flex align-center gap-3" rounded="xl">
                      <v-icon color="success" size="20">mdi-shield-check</v-icon>
                      <p class="text-caption mb-0" style="opacity:0.7; line-height:1.6;">
                        FPX payments are processed directly by your bank. TicketVault never sees your banking credentials.
                      </p>
                    </v-card>
                  </div>

                  <!-- eWallet -->
                  <div v-else-if="paymentMethod === 'ewallet'" key="ewallet" class="payment-form">
                    <p class="text-body-2 mb-5" style="opacity:0.6; line-height:1.7;">
                      Select your eWallet. You'll be redirected or prompted to authorise in your wallet app.
                    </p>
                    <div class="ewallet-grid">
                      <button
                        v-for="w in eWallets"
                        :key="w.value"
                        :class="['ewallet-btn', selectedWallet === w.value ? 'wallet-active' : '']"
                        @click="selectedWallet = w.value"
                      >
                        <v-icon size="22" :color="w.color" class="mb-1">{{ w.icon }}</v-icon>
                        <span class="text-caption font-weight-medium">{{ w.label }}</span>
                      </button>
                    </div>
                  </div>
                </transition>

                <!-- Promo code -->
                <div class="mt-6 mb-6">
                  <div v-if="!showPromo" class="d-flex">
                    <button class="inline-link text-body-2" @click="showPromo = true">
                      <v-icon size="14" class="mr-1">mdi-tag-outline</v-icon> Have a promo code?
                    </button>
                  </div>
                  <div v-else class="d-flex gap-2">
                    <v-text-field
                      v-model="promoCode"
                      label="Promo code"
                      variant="outlined"
                      density="compact"
                      rounded="lg"
                      hide-details
                      style="flex:1;"
                      :error="promoError"
                      :success="promoApplied"
                    />
                    <v-btn color="primary" variant="tonal" rounded="lg" :loading="promoLoading" @click="applyPromo">
                      Apply
                    </v-btn>
                  </div>
                  <p v-if="promoApplied" class="text-caption text-success mt-2">
                    <v-icon size="12" class="mr-1">mdi-check-circle</v-icon> SAVE10 applied — 10% off!
                  </p>
                  <p v-if="promoError" class="text-caption text-error mt-2">
                    <v-icon size="12" class="mr-1">mdi-alert-circle</v-icon> Invalid or expired promo code
                  </p>
                </div>

                <v-btn color="primary" size="x-large" block rounded="lg" class="font-weight-bold" @click="goToStep3">
                  Review Order <v-icon end>mdi-arrow-right</v-icon>
                </v-btn>
              </div>

              <!-- STEP 3: Review -->
              <div v-else-if="step === 3" key="s3">
                <h2 class="display-font text-h5 font-weight-bold mb-2">Review Your Order</h2>
                <p class="text-body-2 mb-6" style="opacity:0.55;">Please check everything before confirming your purchase.</p>

                <!-- Contact summary -->
                <v-card class="review-section mb-4 glass-card" rounded="xl">
                  <div class="d-flex align-center justify-space-between pa-5 pb-3">
                    <div class="d-flex align-center gap-2">
                      <v-icon color="primary" size="18">mdi-account-circle-outline</v-icon>
                      <h3 class="display-font text-body-1 font-weight-bold">Contact</h3>
                    </div>
                    <v-btn variant="text" size="x-small" color="primary" @click="step = 1">Edit</v-btn>
                  </div>
                  <v-divider style="border-color:rgba(255,255,255,0.06);" />
                  <div class="pa-5 pt-4">
                    <p class="text-body-2 mb-1">
                      <strong>{{ contactForm.firstName }} {{ contactForm.lastName }}</strong>
                    </p>
                    <p class="text-body-2 mb-1" style="opacity:0.65;">{{ contactForm.email }}</p>
                    <p class="text-body-2 mb-0" style="opacity:0.65;">{{ contactForm.phone }}</p>
                  </div>
                </v-card>

                <!-- Payment summary -->
                <v-card class="review-section mb-4 glass-card" rounded="xl">
                  <div class="d-flex align-center justify-space-between pa-5 pb-3">
                    <div class="d-flex align-center gap-2">
                      <v-icon color="primary" size="18">mdi-credit-card-outline</v-icon>
                      <h3 class="display-font text-body-1 font-weight-bold">Payment</h3>
                    </div>
                    <v-btn variant="text" size="x-small" color="primary" @click="step = 2">Edit</v-btn>
                  </div>
                  <v-divider style="border-color:rgba(255,255,255,0.06);" />
                  <div class="pa-5 pt-4 d-flex align-center gap-3">
                    <v-icon size="20" color="primary">{{ paymentMethods.find(m=>m.value===paymentMethod)?.icon }}</v-icon>
                    <p class="text-body-2 mb-0">{{ paymentSummaryLabel }}</p>
                  </div>
                </v-card>

                <!-- Tickets summary -->
                <v-card class="review-section mb-6 glass-card" rounded="xl">
                  <div class="d-flex align-center gap-2 pa-5 pb-3">
                    <v-icon color="primary" size="18">mdi-ticket-outline</v-icon>
                    <h3 class="display-font text-body-1 font-weight-bold">Tickets</h3>
                  </div>
                  <v-divider style="border-color:rgba(255,255,255,0.06);" />
                  <div
                    v-for="(item, i) in cartStore.items"
                    :key="item.id"
                  >
                    <div class="d-flex align-center pa-5 gap-4">
                      <v-img :src="item.image" cover width="52" height="52" rounded="lg" class="flex-shrink-0" />
                      <div class="flex-grow-1">
                        <p class="text-body-2 font-weight-bold mb-0">{{ item.title }}</p>
                        <p class="text-caption mb-0" style="opacity:0.5;">{{ item.date }} · {{ item.venue }}</p>
                      </div>
                      <div class="text-right flex-shrink-0">
                        <p class="text-body-2 font-weight-bold mb-0 text-primary">
                          RM {{ (item.priceFrom * item.qty).toLocaleString() }}
                        </p>
                        <p class="text-caption mb-0" style="opacity:0.45;">× {{ item.qty }}</p>
                      </div>
                    </div>
                    <v-divider v-if="i < cartStore.items.length - 1" style="border-color:rgba(255,255,255,0.05);" />
                  </div>
                </v-card>

                <!-- T&Cs -->
                <v-checkbox
                  v-model="agreedToTerms"
                  color="primary"
                  density="compact"
                  class="mb-6"
                  :error="termsError"
                >
                  <template #label>
                    <span class="text-body-2" style="opacity:0.75;">
                      I agree to the
                      <router-link to="/terms" target="_blank" class="text-primary">Terms of Service</router-link>,
                      <router-link to="/refunds" target="_blank" class="text-primary">Refund Policy</router-link>
                      and confirm all attendee details are correct.
                    </span>
                  </template>
                </v-checkbox>

                <v-alert v-if="termsError" type="error" variant="tonal" density="compact" rounded="lg" class="mb-4 text-body-2">
                  Please agree to the terms before proceeding.
                </v-alert>

                <v-btn
                  color="primary"
                  size="x-large"
                  block
                  rounded="lg"
                  class="font-weight-bold"
                  :loading="processingPayment"
                  @click="confirmOrder"
                >
                  <v-icon start>mdi-lock-outline</v-icon>
                  Pay RM {{ grandTotal.toLocaleString() }}
                </v-btn>
                <p class="text-center text-caption mt-3" style="opacity:0.35;">
                  <v-icon size="12" class="mr-1">mdi-shield-check</v-icon>
                  256-bit SSL · Your payment is fully protected
                </p>
              </div>

            </transition>
          </v-col>

          <!-- ── RIGHT: Order summary sidebar ── -->
          <v-col cols="12" md="5" class="pl-md-8">
            <v-card class="order-summary-card" rounded="xl" style="position: sticky; top: 96px;">
              <div class="pa-6">
                <h3 class="display-font text-body-1 font-weight-bold mb-5">Order Summary</h3>

                <!-- Items -->
                <div
                  v-for="item in cartStore.items"
                  :key="item.id"
                  class="d-flex align-center gap-3 mb-4"
                >
                  <v-img :src="item.image" cover width="48" height="48" rounded="lg" class="flex-shrink-0" />
                  <div class="flex-grow-1 min-width-0">
                    <p class="text-body-2 font-weight-bold mb-0 summary-item-title">{{ item.title }}</p>
                    <p class="text-caption mb-0" style="opacity:0.45;">× {{ item.qty }}</p>
                  </div>
                  <p class="text-body-2 font-weight-bold flex-shrink-0">
                    RM {{ (item.priceFrom * item.qty).toLocaleString() }}
                  </p>
                </div>

                <v-divider class="my-4" style="border-color:rgba(255,255,255,0.07);" />

                <!-- Promo applied -->
                <div v-if="promoApplied" class="d-flex justify-space-between text-body-2 mb-2 text-success">
                  <span><v-icon size="14" class="mr-1">mdi-tag</v-icon>Promo (SAVE10)</span>
                  <span>− RM {{ promoSaving.toLocaleString() }}</span>
                </div>

                <div class="d-flex justify-space-between text-body-2 mb-2" style="opacity:0.6;">
                  <span>Subtotal</span>
                  <span>RM {{ discountedSubtotal.toLocaleString() }}</span>
                </div>
                <div class="d-flex justify-space-between text-body-2 mb-2" style="opacity:0.6;">
                  <span>Booking fee (3%)</span>
                  <span>RM {{ bookingFee.toLocaleString() }}</span>
                </div>
                <div class="d-flex justify-space-between text-body-2 mb-4" style="opacity:0.6;">
                  <span>SST (6%)</span>
                  <span>RM {{ sstAmount.toLocaleString() }}</span>
                </div>

                <v-divider style="border-color:rgba(255,255,255,0.07);" />

                <div class="d-flex justify-space-between align-center mt-4">
                  <span class="display-font text-body-1 font-weight-bold">Total</span>
                  <span class="display-font text-h5 font-weight-bold text-primary">
                    RM {{ grandTotal.toLocaleString() }}
                  </span>
                </div>

                <v-divider class="my-4" style="border-color:rgba(255,255,255,0.07);" />

                <!-- Trust signals -->
                <div class="d-flex flex-column gap-2">
                  <div v-for="t in trustSignals" :key="t.text" class="d-flex align-center gap-2">
                    <v-icon :color="t.color" size="15">{{ t.icon }}</v-icon>
                    <span class="text-caption" style="opacity:0.6;">{{ t.text }}</span>
                  </div>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </template>
  </main>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useCartStore, useAuthStore } from '@/stores'

const cartStore = useCartStore()
const authStore = useAuthStore()

// ── State ──────────────────────────────────────────────────────
const step       = ref(1)
const confirmed  = ref(false)
const orderRef   = ref('')
const confirmedItems = ref([])
const processingPayment = ref(false)

// Contact
const contactForm = reactive({
  firstName: '', lastName: '', email: '', emailConfirm: '', phone: '',
})
const contactErrors = reactive({})
const attendeeNames = reactive({})

// Payment
const paymentMethod  = ref('card')
const cardFlipped    = ref(false)
const cardForm       = reactive({ number: '', name: '', expiry: '', cvv: '', saveCard: false })
const paymentErrors  = reactive({})
const fpxBank        = ref(null)
const selectedWallet = ref(null)

// Promo
const showPromo    = ref(false)
const promoCode    = ref('')
const promoApplied = ref(false)
const promoError   = ref(false)
const promoLoading = ref(false)

// Review
const agreedToTerms = ref(false)
const termsError    = ref(false)

// ── Data ──────────────────────────────────────────────────────
const steps = [
  { label: 'Contact'  },
  { label: 'Payment'  },
  { label: 'Review'   },
]

const paymentMethods = [
  { value: 'card',    label: 'Card',    icon: 'mdi-credit-card-outline'  },
  { value: 'fpx',     label: 'FPX',     icon: 'mdi-bank-outline'         },
  { value: 'ewallet', label: 'eWallet', icon: 'mdi-wallet-outline'       },
]

const fpxBanks = [
  'Maybank2u', 'CIMB Clicks', 'Public Bank', 'RHB Bank',
  'Hong Leong Bank', 'AmBank', 'Bank Islam', 'Bank Rakyat',
]

const eWallets = [
  { value: 'grabpay', label: 'GrabPay',    icon: 'mdi-wallet',       color: '#00B14F' },
  { value: 'tng',     label: 'Touch \'n Go', icon: 'mdi-contactless-payment', color: '#1ABBE9' },
  { value: 'boost',   label: 'Boost',      icon: 'mdi-lightning-bolt', color: '#FF6600' },
  { value: 'shopeepay', label: 'ShopeePay', icon: 'mdi-shopping',    color: '#EE4D2D' },
]

const trustSignals = [
  { icon: 'mdi-shield-check',        color: 'success',   text: '256-bit SSL encryption'              },
  { icon: 'mdi-lock-outline',        color: 'primary',   text: 'PCI-DSS compliant payments'          },
  { icon: 'mdi-ticket-confirmation', color: 'secondary', text: 'Instant ticket delivery via email'   },
  { icon: 'mdi-cash-refund',         color: 'warning',   text: 'Flexible refund policy'              },
]

// ── Computed ──────────────────────────────────────────────────
const formattedCardNumber = computed(() => {
  const n = cardForm.number.replace(/\s/g, '')
  return n ? n.padEnd(16, '•').match(/.{1,4}/g).join(' ') : '•••• •••• •••• ••••'
})

const cardBrandIcon = computed(() => {
  const n = cardForm.number.replace(/\s/g, '')
  if (n.startsWith('4'))  return 'mdi-credit-card'
  if (n.startsWith('5'))  return 'mdi-credit-card'
  if (n.startsWith('3'))  return 'mdi-credit-card'
  return ''
})

const promoSaving = computed(() => promoApplied.value ? Math.round(cartStore.total * 0.10) : 0)
const discountedSubtotal = computed(() => cartStore.total - promoSaving.value)
const bookingFee  = computed(() => Math.round(discountedSubtotal.value * 0.03))
const sstAmount   = computed(() => Math.round(discountedSubtotal.value * 0.06))
const grandTotal  = computed(() => discountedSubtotal.value + bookingFee.value + sstAmount.value)

const paymentSummaryLabel = computed(() => {
  if (paymentMethod.value === 'card') {
    const last4 = cardForm.number.replace(/\s/g, '').slice(-4)
    return last4 ? `Card ending in ${last4}` : 'Credit / Debit Card'
  }
  if (paymentMethod.value === 'fpx')     return fpxBank.value ? `FPX — ${fpxBank.value}` : 'FPX Online Banking'
  if (paymentMethod.value === 'ewallet') {
    const w = eWallets.find(e => e.value === selectedWallet.value)
    return w ? `eWallet — ${w.label}` : 'eWallet'
  }
  return ''
})

// ── Validation ────────────────────────────────────────────────
function validateContact() {
  Object.keys(contactErrors).forEach(k => delete contactErrors[k])
  if (!contactForm.firstName.trim()) contactErrors.firstName = 'Required'
  if (!contactForm.lastName.trim())  contactErrors.lastName  = 'Required'
  if (!contactForm.email || !contactForm.email.includes('@')) contactErrors.email = 'Enter a valid email'
  if (contactForm.email !== contactForm.emailConfirm) contactErrors.emailConfirm = 'Emails do not match'
  if (!contactForm.phone.trim()) contactErrors.phone = 'Required'
  return !Object.keys(contactErrors).length
}

function validatePayment() {
  Object.keys(paymentErrors).forEach(k => delete paymentErrors[k])
  if (paymentMethod.value === 'card') {
    const n = cardForm.number.replace(/\s/g, '')
    if (n.length < 16)                paymentErrors.number = 'Enter a valid 16-digit card number'
    if (!cardForm.name.trim())         paymentErrors.name   = 'Required'
    if (cardForm.expiry.length < 5)    paymentErrors.expiry = 'Enter MM/YY'
    if (cardForm.cvv.length < 3)       paymentErrors.cvv    = 'Enter CVV'
  }
  if (paymentMethod.value === 'fpx' && !fpxBank.value)        paymentErrors.fpx    = 'Select a bank'
  if (paymentMethod.value === 'ewallet' && !selectedWallet.value) paymentErrors.ewallet = 'Select a wallet'
  return !Object.keys(paymentErrors).length
}

// ── Actions ───────────────────────────────────────────────────
function goToStep2() {
  if (validateContact()) step.value = 2
}

function goToStep3() {
  if (validatePayment()) step.value = 3
}

async function confirmOrder() {
  termsError.value = false
  if (!agreedToTerms.value) { termsError.value = true; return }
  processingPayment.value = true
  // Simulate payment processing
  await new Promise(r => setTimeout(r, 2200))
  confirmedItems.value = [...cartStore.items]
  orderRef.value = 'TV-' + Date.now().toString(36).toUpperCase()
  cartStore.clearCart()
  processingPayment.value = false
  confirmed.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function applyPromo() {
  promoError.value   = false
  promoApplied.value = false
  promoLoading.value = true
  await new Promise(r => setTimeout(r, 800))
  promoLoading.value = false
  if (promoCode.value.toUpperCase() === 'SAVE10') {
    promoApplied.value = true
  } else {
    promoError.value = true
  }
}

// Card formatting
function formatCardNumber() {
  let v = cardForm.number.replace(/\D/g, '').slice(0, 16)
  cardForm.number = v.match(/.{1,4}/g)?.join(' ') || v
}

function formatExpiry() {
  let v = cardForm.expiry.replace(/\D/g, '').slice(0, 4)
  if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2)
  cardForm.expiry = v
}
</script>

<style scoped>
/* ── Step progress ── */
.step-progress { overflow-x: auto; }
.step-track {
  display: flex;
  align-items: center;
  min-width: max-content;
  gap: 0;
}
.step-item {
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
}
.step-circle {
  width: 32px; height: 32px;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.15);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  flex-shrink: 0;
  transition: all 250ms ease;
}
.step-active .step-circle {
  border-color: rgb(var(--v-theme-primary));
  background: rgba(255,61,90,0.15);
  color: rgb(var(--v-theme-primary));
  box-shadow: 0 0 0 4px rgba(255,61,90,0.15);
}
.step-done .step-circle {
  border-color: rgb(var(--v-theme-primary));
  background: rgb(var(--v-theme-primary));
}
.step-label {
  opacity: 0.4;
  transition: opacity 250ms ease;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 0.7rem;
}
.step-active .step-label, .step-done .step-label { opacity: 1; }
.step-connector {
  width: 48px; height: 2px;
  background: rgba(255,255,255,0.1);
  margin: 0 12px;
  border-radius: 1px;
  transition: background 250ms ease;
}
.connector-done { background: rgb(var(--v-theme-primary)); }
.step-num { font-size: 0.8rem; }

/* ── Payment method grid ── */
.payment-method-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.payment-method-btn {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 14px 8px;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  background: rgba(255,255,255,0.02);
  cursor: pointer;
  transition: border-color 160ms ease, background 160ms ease;
  gap: 4px;
}
.payment-method-btn:hover { border-color: rgba(255,255,255,0.18); }
.pm-active {
  border-color: rgb(var(--v-theme-primary)) !important;
  background: rgba(255,61,90,0.08) !important;
}

/* ── Credit card preview ── */
.card-preview {
  width: 100%;
  max-width: 340px;
  height: 190px;
  perspective: 1000px;
  margin: 0 auto;
  position: relative;
}
.card-front, .card-back {
  position: absolute; inset: 0;
  border-radius: 18px;
  padding: 24px;
  backface-visibility: hidden;
  transition: transform 500ms cubic-bezier(0.4, 0, 0.2, 1);
  background: linear-gradient(135deg, #1C1C2E 0%, #2A1A3E 50%, #1E2A3E 100%);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  overflow: hidden;
}
.card-front::before {
  content: '';
  position: absolute;
  top: -40px; right: -40px;
  width: 200px; height: 200px;
  border-radius: 50%;
  background: rgba(255,61,90,0.12);
}
.card-back { transform: rotateY(180deg); }
.card-preview.flipped .card-front { transform: rotateY(-180deg); }
.card-preview.flipped .card-back  { transform: rotateY(0deg); }

.card-chip { margin-bottom: 16px; }
.card-number {
  font-size: 1.15rem;
  letter-spacing: 0.18em;
  color: rgba(255,255,255,0.9);
  margin-bottom: 20px;
}
.card-label { font-size: 0.6rem; opacity: 0.5; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 2px; }
.card-value { font-size: 0.8rem; font-weight: 600; color: rgba(255,255,255,0.9); margin-bottom: 0; font-family: var(--font-display); }

.card-strip {
  position: absolute; top: 40px; left: 0; right: 0;
  height: 40px;
  background: rgba(0,0,0,0.6);
}
.card-cvv-row {
  position: absolute; bottom: 40px; left: 24px; right: 24px;
  display: flex; align-items: center; gap: 12px;
}
.card-cvv-bar {
  flex: 1; height: 36px;
  background: repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 8px, transparent 8px, transparent 12px);
  border-radius: 4px;
}
.cvv-box {
  width: 56px; background: white; border-radius: 6px;
  padding: 4px 8px;
}
.cvv-box .card-label { color: #333; }
.cvv-box .card-value { color: #111; }

/* ── eWallet grid ── */
.ewallet-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.ewallet-btn {
  display: flex; flex-direction: column; align-items: center;
  padding: 16px; gap: 6px;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  background: rgba(255,255,255,0.02);
  cursor: pointer;
  transition: border-color 160ms, background 160ms;
}
.ewallet-btn:hover { border-color: rgba(255,255,255,0.18); }
.wallet-active {
  border-color: rgb(var(--v-theme-primary)) !important;
  background: rgba(255,61,90,0.08) !important;
}

/* ── Review sections ── */
.review-section {
  border: 1px solid rgba(255,255,255,0.06);
  transition: border-color 200ms ease;
}
.review-section:hover { border-color: rgba(255,255,255,0.12); }

/* ── Order summary ── */
.order-summary-card {
  background: rgb(var(--v-theme-surface)) !important;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 16px 40px rgba(0,0,0,0.3);
}
.summary-item-title {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ── Confirmation ── */
.confirmation-screen { position: relative; overflow: hidden; }
.confetti-bg {
  position: fixed; inset: 0;
  background:
    radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,230,118,0.08) 0%, transparent 60%),
    radial-gradient(ellipse 50% 60% at 80% 80%, rgba(255,61,90,0.06) 0%, transparent 60%);
  pointer-events: none; z-index: 0;
}
.success-icon-wrap {
  width: 80px; height: 80px;
  border-radius: 50%;
  background: rgba(0,230,118,0.12);
  border: 2px solid rgba(0,230,118,0.3);
  display: flex; align-items: center; justify-content: center;
  animation: successPop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards;
}
@keyframes successPop {
  from { transform: scale(0); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}
.confirmed-ticket {
  border: 1px solid rgba(255,255,255,0.08);
}
.qr-placeholder {
  width: 60px; height: 60px;
  border: 2px dashed rgba(255,255,255,0.15);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
}

/* ── Inline link ── */
.inline-link {
  background: none; border: none; cursor: pointer;
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
  transition: opacity 150ms;
  padding: 0;
}
.inline-link:hover { opacity: 0.75; }

/* ── Transitions ── */
.step-slide-enter-active, .step-slide-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}
.step-slide-enter-from { opacity: 0; transform: translateX(24px); }
.step-slide-leave-to   { opacity: 0; transform: translateX(-16px); }

.form-fade-enter-active, .form-fade-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}
.form-fade-enter-from { opacity: 0; transform: translateY(8px); }
.form-fade-leave-to   { opacity: 0; transform: translateY(-6px); }
</style>
