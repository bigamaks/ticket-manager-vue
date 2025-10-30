<template>
  <header class="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">

    <nav class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">

        <RouterLink 
          to="/" 
          class="flex items-center gap-3 font-bold text-2xl text-gray-900 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-2 py-1"
        >
          <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Ticket class="w-5 h-5 text-white" />
          </div>
          <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Clear Desk
          </span>
        </RouterLink>

        <div class="flex items-center gap-8">
          <template v-if="!isAuthenticated">
            <RouterLink
              to="/login"
              class="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-3 py-2"
            >
              Sign In
            </RouterLink>
            <RouterLink
              to="/signup"
              class="text-base font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-4 py-2"
            >
              Get Started
            </RouterLink>
          </template>

          <template v-else>
            <RouterLink
              to="/dashboard"
              class="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-3 py-2"
              :class="{ 'text-blue-600 font-semibold': $route.path === '/dashboard' }"
            >
              Dashboard
            </RouterLink>
            <RouterLink
              to="/tickets"
              class="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-3 py-2"
              :class="{ 'text-blue-600 font-semibold': $route.path === '/tickets' }"
            >
              Tickets
            </RouterLink>
            
            <!-- User Menu -->
            <div class="flex items-center gap-4 pl-4 border-l border-gray-200">
              <span class="text-sm text-gray-600 hidden sm:block">
                Welcome, {{ userName }}
              </span>
              <button
                @click="logout"
                class="text-base font-medium text-red-600 hover:text-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg px-3 py-2 border border-red-200 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          </template>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu (Optional enhancement) -->
    <div v-if="showMobileMenu" class="lg:hidden bg-white border-t border-gray-200 px-4 py-4">
      <div class="space-y-3">
        <template v-if="!isAuthenticated">
          <RouterLink
            to="/login"
            class="block text-base font-medium text-gray-600 hover:text-gray-900 transition-colors py-2"
            @click="showMobileMenu = false"
          >
            Sign In
          </RouterLink>
          <RouterLink
            to="/signup"
            class="block text-base font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors rounded-lg px-4 py-2 text-center"
            @click="showMobileMenu = false"
          >
            Get Started
          </RouterLink>
        </template>
        <template v-else>
          <RouterLink
            to="/dashboard"
            class="block text-base font-medium text-gray-600 hover:text-gray-900 transition-colors py-2"
            @click="showMobileMenu = false"
          >
            Dashboard
          </RouterLink>
          <RouterLink
            to="/tickets"
            class="block text-base font-medium text-gray-600 hover:text-gray-900 transition-colors py-2"
            @click="showMobileMenu = false"
          >
            Tickets
          </RouterLink>
          <button
            @click="logout"
            class="block w-full text-base font-medium text-red-600 hover:text-red-700 transition-colors text-left py-2 border-t border-gray-200 pt-4"
          >
            Logout
          </button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { toast } from 'vue-sonner'
import { Ticket } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const showMobileMenu = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated?.value)
const userName = computed(() => authStore.user?.value?.name || 'User')

// Initialize auth state when component mounts
onMounted(() => {
  authStore.initializeAuth()
  console.log('Header mounted - Auth state:', {
    isAuthenticated: authStore.isAuthenticated?.value,
    user: authStore.user?.value,
    session: authStore.session?.value
  })
})

const logout = () => {
  authStore.logout()
  toast.success('You have been logged out successfully')
  router.push('/')
  showMobileMenu.value = false
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}
</script>