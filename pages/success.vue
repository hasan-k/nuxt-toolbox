<template>
  <v-app>
    <v-main>
      <v-container fluid fill-height>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="10" md="8" lg="6" class="text-center">
            <div class="success-animation mb-6">
              <v-icon size="120" color="success" class="pulse-icon">
                mdi-check-circle
              </v-icon>
            </div>

            <h1 class="display-2 font-weight-bold mb-4 primary--text">
              Welcome to S2P!
            </h1>

            <div class="confetti-container">
              <div v-for="i in 50" :key="i" class="confetti" :style="confettiStyle(i)"></div>
            </div>

            <v-card elevation="4" class="rounded-lg pa-8">
              <v-card-text>
                <p class="text-h5 mb-4">
                  Thank you for joining the beta program!
                </p>
                
                <v-divider class="my-6"></v-divider>

                <div class="text-left">
                  <h3 class="text-h6 font-weight-bold mb-3">What happens next?</h3>
                  
                  <v-timeline dense class="mb-4">
                    <v-timeline-item color="success" small>
                      <div class="text-body-1">
                        <strong>Check your email</strong> - We've sent you a confirmation message
                      </div>
                    </v-timeline-item>
                    
                    <v-timeline-item color="primary" small>
                      <div class="text-body-1">
                        <strong>Within 48 hours</strong> - Our team will review your application
                      </div>
                    </v-timeline-item>
                    
                    <v-timeline-item color="info" small>
                      <div class="text-body-1">
                        <strong>Get personalized insights</strong> - Tailored compliance checklist for your business
                      </div>
                    </v-timeline-item>
                    
                    <v-timeline-item color="accent" small>
                      <div class="text-body-1">
                        <strong>Early access</strong> - Login credentials and full platform access
                      </div>
                    </v-timeline-item>
                  </v-timeline>

                  <v-alert type="success" text class="mt-6">
                    <div class="text-body-2">
                      <v-icon left small>mdi-lightbulb</v-icon>
                      <strong>Pro Tip:</strong> Add team@s2p.co.za to your contacts so our emails don't end up in spam.
                    </div>
                  </v-alert>
                </div>

                <v-divider class="my-6"></v-divider>

                <div class="text-center">
                  <p class="text-h6 mb-4">Stay connected</p>
                  
                  <v-btn
                    v-for="social in socials"
                    :key="social.icon"
                    :color="social.color"
                    icon
                    large
                    class="mx-2"
                  >
                    <v-icon>{{ social.icon }}</v-icon>
                  </v-btn>
                </div>

                <v-btn
                  color="primary"
                  x-large
                  block
                  class="mt-8"
                  to="/"
                >
                  <v-icon left>mdi-home</v-icon>
                  Back to Home
                </v-btn>
              </v-card-text>
            </v-card>

            <p class="mt-8 text-h6 font-weight-light primary--text">
              Elevate and Celebrate.
            </p>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      socials: [
        { icon: 'mdi-facebook', color: '#1877F2' },
        { icon: 'mdi-twitter', color: '#1DA1F2' },
        { icon: 'mdi-linkedin', color: '#0A66C2' },
        { icon: 'mdi-instagram', color: '#E4405F' },
      ],
    }
  },
  methods: {
    confettiStyle(index) {
      const colors = ['#2E7D32', '#FF6F00', '#0288D1', '#D32F2F', '#FFC107']
      const randomColor = colors[Math.floor(Math.random() * colors.length)]
      const randomLeft = Math.random() * 100
      const randomDelay = Math.random() * 3
      const randomDuration = 3 + Math.random() * 2
      
      return {
        left: `${randomLeft}%`,
        backgroundColor: randomColor,
        animationDelay: `${randomDelay}s`,
        animationDuration: `${randomDuration}s`,
      }
    },
  },
}
</script>

<style scoped>
.v-main {
  background: linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%);
  min-height: 100vh;
}

.success-animation {
  position: relative;
  display: inline-block;
}

.pulse-icon {
  animation: pulse-success 1.5s ease-in-out infinite;
}

@keyframes pulse-success {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

.rounded-lg {
  border-radius: 16px !important;
}

.confetti-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: 1000;
}

.confetti {
  position: absolute;
  width: 10px;
  height: 10px;
  top: -10px;
  animation: fall linear infinite;
  opacity: 0.8;
}

@keyframes fall {
  0% {
    top: -10%;
    transform: translateX(0) rotateZ(0deg);
  }
  100% {
    top: 110%;
    transform: translateX(100px) rotateZ(360deg);
  }
}

.v-timeline-item {
  padding-bottom: 16px;
}
</style>
