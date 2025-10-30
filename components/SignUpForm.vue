<template>
  <v-form
    ref="netform"
    name="S2P Beta Sign Up"
    method="POST"
    data-netlify="true"
    netlify-honeypot="bot-field"
    @submit.prevent="handleSubmit"
  >
    <input type="hidden" name="form-name" value="S2P Beta Sign Up" />
    
    <p class="hidden">
      <label>
        Don't fill this out if you're human: <input name="bot-field" />
      </label>
    </p>

    <v-stepper v-model="step" flat>
      <v-stepper-header>
        <v-stepper-step :complete="step > 1" step="1" color="primary">
          Personal Info
        </v-stepper-step>
        <v-divider></v-divider>
        <v-stepper-step :complete="step > 2" step="2" color="primary">
          Business Info
        </v-stepper-step>
        <v-divider></v-divider>
        <v-stepper-step :complete="step > 3" step="3" color="primary">
          Compliance Focus
        </v-stepper-step>
      </v-stepper-header>

      <v-stepper-items>
        <v-stepper-content step="1">
          <v-text-field
            v-model="formData.fullName"
            name="fullName"
            label="Full Name *"
            prepend-icon="mdi-account"
            outlined
            dense
            required
          ></v-text-field>

          <v-text-field
            v-model="formData.email"
            name="email"
            label="Email Address *"
            prepend-icon="mdi-email"
            outlined
            dense
            type="email"
            required
          ></v-text-field>

          <v-text-field
            v-model="formData.phone"
            name="phone"
            label="Phone (optional)"
            prepend-icon="mdi-phone"
            outlined
            dense
            type="tel"
          ></v-text-field>

          <v-select
            v-model="formData.language"
            name="language"
            :items="languages"
            label="Preferred Language *"
            prepend-icon="mdi-translate"
            outlined
            dense
            required
          ></v-select>

          <v-select
            v-model="formData.province"
            name="province"
            :items="provinces"
            label="Province *"
            prepend-icon="mdi-map-marker"
            outlined
            dense
            required
          ></v-select>

          <v-btn color="primary" @click="step = 2">
            Continue
            <v-icon right>mdi-arrow-right</v-icon>
          </v-btn>
        </v-stepper-content>

        <v-stepper-content step="2">
          <v-text-field
            v-model="formData.businessName"
            name="businessName"
            label="Business Name *"
            prepend-icon="mdi-store"
            outlined
            dense
            required
          ></v-text-field>

          <v-select
            v-model="formData.businessType"
            name="businessType"
            :items="businessTypes"
            label="Business Type *"
            prepend-icon="mdi-briefcase"
            outlined
            dense
            required
          ></v-select>

          <v-select
            v-model="formData.employees"
            name="employees"
            :items="employeeRanges"
            label="Number of Employees *"
            prepend-icon="mdi-account-group"
            outlined
            dense
            required
          ></v-select>

          <v-radio-group
            v-model="formData.complianceStatus"
            name="complianceStatus"
            label="Compliance Status"
            required
          >
            <v-radio label="Not Started" value="Not Started"></v-radio>
            <v-radio label="Partially Compliant" value="Partially Compliant"></v-radio>
            <v-radio label="Fully Compliant" value="Fully Compliant"></v-radio>
          </v-radio-group>

          <v-text-field
            v-model="formData.trackingMethod"
            name="trackingMethod"
            label="How do you track compliance today?"
            prepend-icon="mdi-clipboard-list"
            outlined
            dense
            placeholder="e.g., spreadsheets, paper files, nothing yet..."
          ></v-text-field>

          <v-btn text @click="step = 1">
            <v-icon left>mdi-arrow-left</v-icon>
            Back
          </v-btn>
          <v-btn color="primary" @click="step = 3" class="ml-2">
            Continue
            <v-icon right>mdi-arrow-right</v-icon>
          </v-btn>
        </v-stepper-content>

        <v-stepper-content step="3">
          <p class="text-body-2 mb-3">Which areas are you most interested in improving?</p>
          <v-checkbox
            v-for="area in complianceAreas"
            :key="area"
            v-model="formData.complianceFocus"
            :label="area"
            :value="area"
            :name="'complianceFocus_' + area.replace(/\s+/g, '_')"
            dense
          ></v-checkbox>

          <v-radio-group
            v-model="formData.assistanceLevel"
            name="assistanceLevel"
            label="Would you like help submitting your documents?"
            required
            class="mt-4"
          >
            <v-radio
              label="Yes, handle it for me (Premium)"
              value="Premium"
            ></v-radio>
            <v-radio
              label="I'll upload manually (Free)"
              value="Free"
            ></v-radio>
            <v-radio
              label="Just exploring (Trial)"
              value="Trial"
            ></v-radio>
          </v-radio-group>

          <v-checkbox
            v-model="formData.popiaConsent"
            name="popiaConsent"
            required
            class="mt-4"
          >
            <template #label>
              <span class="text-caption">
                By submitting this form, you consent to S2P securely storing your data under POPIA regulations. *
              </span>
            </template>
          </v-checkbox>

          <v-alert v-if="errorMessage" type="error" dense class="mt-4">
            {{ errorMessage }}
          </v-alert>

          <v-btn text @click="step = 2">
            <v-icon left>mdi-arrow-left</v-icon>
            Back
          </v-btn>
          <v-btn
            type="submit"
            color="success"
            class="ml-2"
            :loading="submitting"
            :disabled="!formData.popiaConsent || submitting"
          >
            <v-icon left>mdi-rocket-launch</v-icon>
            Join Beta
          </v-btn>
        </v-stepper-content>
      </v-stepper-items>
    </v-stepper>
  </v-form>
</template>

<script>
export default {
  name: 'SignUpForm',
  data() {
    return {
      step: 1,
      submitting: false,
      errorMessage: null,
      formData: {
        fullName: '',
        email: '',
        phone: '',
        language: '',
        province: '',
        businessName: '',
        businessType: '',
        employees: '',
        complianceStatus: '',
        trackingMethod: '',
        complianceFocus: [],
        assistanceLevel: '',
        popiaConsent: false,
      },
      languages: [
        'English',
        'Afrikaans',
        'isiZulu',
        'isiXhosa',
        'Sesotho',
        'Setswana',
        'Sepedi',
        'Xitsonga',
        'siSwati',
        'Tshivenda',
        'isiNdebele',
        'South African Sign Language',
        'Khoi',
        'San',
      ],
      provinces: [
        'Gauteng',
        'KwaZulu-Natal',
        'Western Cape',
        'Eastern Cape',
        'Limpopo',
        'Mpumalanga',
        'North West',
        'Free State',
        'Northern Cape',
      ],
      businessTypes: [
        'Spaza Shop',
        'Barber/Salon',
        'Takeaway/Restaurant',
        'Hardware Store',
        'Retail Store',
        'Fruit & Veg',
        'Services',
        'Construction',
        'Transport',
        'Manufacturing',
        'Other',
      ],
      employeeRanges: ['0-5', '6-10', '11+'],
      complianceAreas: [
        'Business Licensing',
        'Health & Safety',
        'Food Safety',
        'Environmental / Green Compliance',
        'Tax / Finance',
      ],
    }
  },
  methods: {
    async handleSubmit(e) {
      this.submitting = true
      this.errorMessage = null

      try {
        const formElement = this.$refs.netform.$el
        const formData = new FormData(formElement)
        
        formData.append('complianceFocus', this.formData.complianceFocus.join(', '))
        formData.append('timestamp', new Date().toISOString())

        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString(),
        })

        if (response.ok) {
          this.$router.push('/success')
        } else {
          throw new Error('Form submission failed')
        }
      } catch (error) {
        this.errorMessage = 'Something went wrong. Please try again.'
        this.submitting = false
      }
    },
  },
}
</script>

<style scoped>
.hidden {
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
</style>
