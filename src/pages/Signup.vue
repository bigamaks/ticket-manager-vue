<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <Header />
    
    <main class="flex-1 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <!-- Wavy Background at bottom -->
      <div class="absolute bottom-0 left-0 right-0 transform translate-y-1">
        <svg 
          class="w-full h-24 text-gray-100" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
          ></path>
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
          ></path>
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
          ></path>
        </svg>
      </div>

      <!-- Multiple Decorative Circles -->
      <div class="absolute top-20 -left-20 w-64 h-64 bg-purple-100 rounded-full opacity-30"></div>
      <div class="absolute bottom-20 -right-16 w-48 h-48 bg-blue-100 rounded-full opacity-40"></div>
      <div class="absolute top-1/3 right-1/4 w-32 h-32 bg-purple-50 rounded-full opacity-50"></div>

      <!-- 1440px Container -->
      <div class="max-w-[1440px] mx-auto w-full flex items-center justify-center relative z-10">
        <Card class="w-full max-w-md bg-white rounded-xl shadow-lg border-0">
          <CardHeader class="text-center">
            <div class="flex items-center gap-2 justify-center mb-4">
              <Ticket class="w-6 h-6 text-purple-600" />
              <span class="text-2xl font-bold text-gray-900">Clear Desk</span>
            </div>
            <CardTitle class="text-2xl font-bold text-gray-900">Create Account</CardTitle>
            <CardDescription class="text-gray-600">
              Sign up to start managing your tickets efficiently
            </CardDescription>
          </CardHeader>

          <CardContent>

            <!-- Form Validation Errors -->
            <div v-if="Object.keys(errors).length > 0" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p class="text-red-700 text-sm font-medium mb-1">Please fix the following errors:</p>
              <ul class="text-red-600 text-sm list-disc list-inside">
                <li v-for="error in Object.values(errors)" :key="error">{{ error }}</li>
              </ul>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-4">
              <div>
                <Label for="name" class="text-gray-700 font-medium">Full Name</Label>
                <Input
                  id="name"
                  v-model="form.name"
                  type="text"
                  placeholder="Enter your full name"
                  :error="!!errors.name"
                  class="w-full mt-1"
                />
                <ErrorMessage v-if="errors.name" class="mt-1">{{ errors.name }}</ErrorMessage>
              </div>

              <div>
                <Label for="email" class="text-gray-700 font-medium">Email Address</Label>
                <Input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="your@email.com"
                  :error="!!errors.email"
                  class="w-full mt-1"
                />
                <ErrorMessage v-if="errors.email" class="mt-1">{{ errors.email }}</ErrorMessage>
              </div>

              <div>
                <Label for="password" class="text-gray-700 font-medium">Password</Label>
                <Input
                  id="password"
                  v-model="form.password"
                  type="password"
                  placeholder="Create a secure password"
                  :error="!!errors.password"
                  class="w-full mt-1"
                />
                <ErrorMessage v-if="errors.password" class="mt-1">
                  {{ errors.password }}
                </ErrorMessage>
                <p class="text-xs text-gray-500 mt-1">
                  Must be at least 6 characters long
                </p>
              </div>

              <Button 
                type="submit" 
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors"
                :disabled="isLoading"
              >
                <span v-if="isLoading" class="flex items-center justify-center">
                  <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating Account...
                </span>
                <span v-else>Create Account</span>
              </Button>
            </form>

            <div class="mt-6 text-center">
              <p class="text-gray-600 text-sm">
                Already have an account?
                <RouterLink 
                  to="/login" 
                  class="text-purple-600 hover:text-purple-700 font-medium underline transition-colors"
                >
                  Sign in here
                </RouterLink>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { toast } from 'vue-sonner'
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Label from '@/components/ui/Label.vue'
import Input from '@/components/ui/Input.vue'
import ErrorMessage from '@/components/ui/ErrorMessage.vue'
import Button from '@/components/ui/Button.vue'
import { Ticket } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
})

const errors = ref({})
const isLoading = ref(false)

const validateForm = () => {
  errors.value = {}
  
  // Name validation
  if (!form.value.name.trim()) {
    errors.value.name = 'Full name is required'
  } else if (form.value.name.trim().length < 2) {
    errors.value.name = 'Name must be at least 2 characters long'
  } else if (form.value.name.trim().length > 50) {
    errors.value.name = 'Name must be less than 50 characters'
  }
  
  // Email validation
  if (!form.value.email.trim()) {
    errors.value.email = 'Email address is required'
  } else if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'Please enter a valid email address'
  }
  
  // Password validation
  if (!form.value.password) {
    errors.value.password = 'Password is required'
  } else if (form.value.password.length < 6) {
    errors.value.password = 'Password must be at least 6 characters long'
  } else if (form.value.password.length > 100) {
    errors.value.password = 'Password must be less than 100 characters'
  }
  
  return Object.keys(errors.value).length === 0
}

const handleSubmit = async () => {
  // Clear previous errors
  authStore.clearError()
  
  if (!validateForm()) {
    toast.error('Please fix the form errors before submitting')
    return
  }

  isLoading.value = true
  
  // Simulate API call
  setTimeout(() => {
    if (authStore.signup(form.value.name, form.value.email, form.value.password)) {
      toast.success('Account created successfully! Welcome to Clear Desk.')
      router.push('/dashboard')
    } else {
      toast.error('Unable to create account. Please try again.')
    }
    isLoading.value = false
  }, 1000)
}

// Clear errors when component unmounts
onUnmounted(() => {
  authStore.clearError()
})
</script>