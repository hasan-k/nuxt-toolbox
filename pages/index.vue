<template>
  <v-app>
    <v-main>
      <section id="hero" class="hero-section">
        <v-container>
          <v-row align="center" justify="center" class="fill-height">
            <v-col cols="12" md="8" class="text-center">
              <div class="network-animation mb-8">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="20" r="8" class="node node-1" />
                  <circle cx="100" cy="60" r="8" class="node node-2" />
                  <circle cx="60" cy="100" r="8" class="node node-3" />
                  <circle cx="20" cy="60" r="8" class="node node-4" />
                  <circle cx="60" cy="60" r="10" class="node node-center" />
                  <line x1="60" y1="20" x2="60" y2="60" class="connector" />
                  <line x1="100" y1="60" x2="60" y2="60" class="connector" />
                  <line x1="60" y1="100" x2="60" y2="60" class="connector" />
                  <line x1="20" y1="60" x2="60" y2="60" class="connector" />
                </svg>
              </div>
              
              <div class="logo-container mb-4">
                <h1 class="display-2 font-weight-bold text-white mb-2">S2P</h1>
                <p class="subtitle-1 text-white font-weight-light">Software2People</p>
              </div>

              <h2 class="display-1 font-weight-bold text-white mb-4">
                Compliance should open doors, not close them.
              </h2>
              
              <p class="headline text-white mb-8 font-weight-light">
                Join S2P's beta program and transform compliance into growth.
              </p>
              
              <v-btn
                x-large
                color="success"
                class="cta-button px-8 py-6"
                @click="scrollToForm"
              >
                <v-icon left>mdi-rocket-launch</v-icon>
                Start Your Free Compliance Check
              </v-btn>
              
              <p class="mt-4 text-white caption">Elevate and Celebrate.</p>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <section id="about" class="about-section py-12">
        <v-container>
          <v-row>
            <v-col cols="12" class="text-center mb-8">
              <h2 class="display-1 font-weight-bold mb-4">
                What is S2P?
              </h2>
              <p class="text-h6 font-weight-light px-4">
                S2P is a multilingual compliance toolkit helping small and informal businesses 
                meet regulatory requirements effortlessly. Through document tracking, smart 
                verification, and personalized checklists — S2P turns compliance into opportunity.
              </p>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" sm="6" md="3" class="text-center">
              <v-icon size="64" color="primary" class="mb-4">
                mdi-file-check
              </v-icon>
              <h3 class="text-h6 font-weight-bold mb-2">
                Document Verification
              </h3>
              <p class="text-body-2">
                Smart verification of your business documents
              </p>
            </v-col>

            <v-col cols="12" sm="6" md="3" class="text-center">
              <v-icon size="64" color="accent" class="mb-4">
                mdi-bell-alert
              </v-icon>
              <h3 class="text-h6 font-weight-bold mb-2">
                Compliance Alerts
              </h3>
              <p class="text-body-2">
                Never miss a deadline or requirement
              </p>
            </v-col>

            <v-col cols="12" sm="6" md="3" class="text-center">
              <v-icon size="64" color="info" class="mb-4">
                mdi-chart-line
              </v-icon>
              <h3 class="text-h6 font-weight-bold mb-2">
                Business Insights
              </h3>
              <p class="text-body-2">
                Data-driven insights for growth
              </p>
            </v-col>

            <v-col cols="12" sm="6" md="3" class="text-center">
              <v-icon size="64" color="success" class="mb-4">
                mdi-account-group
              </v-icon>
              <h3 class="text-h6 font-weight-bold mb-2">
                Community Reporting
              </h3>
              <p class="text-body-2">
                Join a network of compliant businesses
              </p>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <section id="signup" ref="signupSection" class="signup-section py-12">
        <v-container>
          <v-row justify="center">
            <v-col cols="12" md="10" lg="8">
              <v-card elevation="8" class="rounded-lg">
                <v-card-title class="primary white--text text-h4 py-6">
                  <v-icon left color="white" size="36">mdi-clipboard-check</v-icon>
                  Join the Beta Program
                </v-card-title>

                <v-card-text class="pa-6">
                  <v-alert type="info" text outlined class="mb-6">
                    <div class="text-body-1">
                      Let's get your business recognized. Small steps toward big growth. 
                      Your compliance journey starts here.
                    </div>
                  </v-alert>

                  <SignUpForm />
                </v-card-text>

                <v-divider></v-divider>

                <v-card-actions class="justify-center pa-6">
                  <v-btn text color="primary" @click="scrollToAbout">
                    <v-icon left>mdi-information</v-icon>
                    Learn More About S2P
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>
    </v-main>

    <v-footer dark padless>
      <v-card flat tile class="primary white--text text-center" width="100%">
        <v-card-text>
          <v-btn
            v-for="icon in socialIcons"
            :key="icon"
            class="mx-2 white--text"
            icon
          >
            <v-icon>{{ icon }}</v-icon>
          </v-btn>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-text class="white--text">
          {{ new Date().getFullYear() }} — <strong>S2P (Software2People)</strong> — Elevate and Celebrate
        </v-card-text>
      </v-card>
    </v-footer>
  </v-app>
</template>

<script>
import SignUpForm from '~/components/SignUpForm.vue'

export default {
  components: {
    SignUpForm,
  },
  data() {
    return {
      socialIcons: [
        'mdi-facebook',
        'mdi-twitter',
        'mdi-linkedin',
        'mdi-instagram',
      ],
    }
  },
  methods: {
    scrollToForm() {
      this.$refs.signupSection.scrollIntoView({ behavior: 'smooth' })
    },
    scrollToAbout() {
      document.getElementById('about').scrollIntoView({ behavior: 'smooth' })
    },
  },
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 50%, #388e3c 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.network-animation {
  display: inline-block;
}

.node {
  fill: #ffffff;
  animation: pulse 2s ease-in-out infinite;
}

.node-center {
  fill: #4caf50;
  animation: pulse-center 2s ease-in-out infinite;
}

.node-1 { animation-delay: 0s; }
.node-2 { animation-delay: 0.5s; }
.node-3 { animation-delay: 1s; }
.node-4 { animation-delay: 1.5s; }

.connector {
  stroke: rgba(255, 255, 255, 0.4);
  stroke-width: 2;
  animation: flow 3s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

@keyframes pulse-center {
  0%, 100% { opacity: 0.8; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.3); }
}

@keyframes flow {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.8; }
}

.cta-button {
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(76, 175, 80, 0.4);
}

.about-section {
  background: #f5f5f5;
}

.signup-section {
  background: linear-gradient(to bottom, #ffffff 0%, #f5f5f5 100%);
}

.rounded-lg {
  border-radius: 16px !important;
}

.v-icon {
  transition: transform 0.3s ease;
}

.v-btn:hover .v-icon {
  transform: scale(1.1);
}
</style>
