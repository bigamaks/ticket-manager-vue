<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <Header />

    <main class="flex-1 py-8">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl mb-12 overflow-hidden">
          <div class="absolute inset-0 overflow-hidden">
           

          </div>
          
          <!-- Decorative Circles -->
          <!-- <div class="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full"></div>
          <div class="absolute -bottom-12 -left-12 w-40 h-40 bg-white/5 rounded-full"></div> -->
          
          <!-- Content -->
          <div class="relative z-10 text-center py-16 px-6">
            <h1 class="text-4xl font-bold text-white mb-4">
              Welcome, {{ userName }} 👋
            </h1>
            <p class="text-white/90 text-lg max-w-2xl mx-auto">
              Manage your tickets and track progress easily with our comprehensive support system.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <!-- Total Tickets -->
          <div class="bg-white rounded-2xl shadow-lg border-0 p-6 text-center hover:shadow-xl transition-shadow">
            <div class="text-3xl font-bold text-blue-600 mb-2" aria-live="polite">
              {{ ticketStats.total }}
            </div>
            <div class="text-gray-600 font-medium">Total Tickets</div>
          </div>

          <!-- Open Tickets -->
          <div class="bg-white rounded-2xl shadow-lg border-0 p-6 text-center hover:shadow-xl transition-shadow">
            <div class="text-3xl font-bold text-green-600 mb-2" aria-live="polite">
              {{ ticketStats.open }}
            </div>
            <div class="text-gray-600 font-medium">Open Tickets</div>
          </div>

          <!-- In Progress Tickets -->
          <div class="bg-white rounded-2xl shadow-lg border-0 p-6 text-center hover:shadow-xl transition-shadow">
            <div class="text-3xl font-bold text-amber-600 mb-2" aria-live="polite">
              {{ ticketStats.in_progress }}
            </div>
            <div class="text-gray-600 font-medium">In Progress</div>
          </div>

          <!-- Closed Tickets -->
          <div class="bg-white rounded-2xl shadow-lg border-0 p-6 text-center hover:shadow-xl transition-shadow">
            <div class="text-3xl font-bold text-gray-600 mb-2" aria-live="polite">
              {{ ticketStats.closed }}
            </div>
            <div class="text-gray-600 font-medium">Resolved Tickets</div>
          </div>
        </div>

        <!-- Recent Tickets Section -->
        <div v-if="recentTickets.length > 0" class="bg-white rounded-2xl shadow-lg border-0 mb-8">
          <div class="p-6 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900">
              Recent Tickets
            </h2>
          </div>
          <div class="p-6">
            <div class="space-y-4" role="list" aria-label="Recent tickets">
              <div 
                v-for="ticket in recentTickets" 
                :key="ticket.id"
                class="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors focus-within:ring-2 focus-within:ring-blue-500"
                role="listitem"
                tabindex="0"
              >
                <div class="flex-1 min-w-0 mb-3 sm:mb-0">
                  <h3 class="font-semibold text-gray-900 text-lg mb-1">
                    {{ ticket.title }}
                  </h3>
                  <p class="text-gray-600 text-sm">
                    {{ ticket.description?.substring(0, 80) || 'No description provided' }}
                    {{ ticket.description && ticket.description.length > 80 ? '...' : '' }}
                  </p>
                  <div class="flex flex-wrap gap-2 mt-2">
                    <span 
                      :class="`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status).bg} ${getStatusColor(ticket.status).text} ${getStatusColor(ticket.status).border} border`"
                      :aria-label="`Status: ${ticket.status.replace('_', ' ')}`"
                    >
                      {{ ticket.status === 'in_progress' ? 'In Progress' : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1) }}
                    </span>
                    <span 
                      class="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200"
                      :aria-label="`Priority: ${ticket.priority}`"
                    >
                      {{ ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1) }}
                    </span>
                  </div>
                </div>
                <div class="flex items-center gap-4 sm:ml-4">
                  <time 
                    class="text-sm text-gray-500 whitespace-nowrap" 
                    :datetime="ticket.createdAt"
                  >
                    {{ formatDate(ticket.createdAt) }}
                  </time>
                </div>
              </div>
            </div>
            <div v-if="tickets.length > 5" class="text-center mt-6">
              <button 
                @click="goToTickets"
                class="text-blue-600 hover:text-blue-500 font-medium border border-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                View All Tickets →
              </button>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white rounded-2xl shadow-lg border-0 mb-8">
          <div class="p-6 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900">
              Quick Actions
            </h2>
          </div>
          <div class="p-6">
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                @click="goToTickets"
                class="flex-1 max-w-xs bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium text-center focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Manage Tickets
              </button>
              <button 
                @click="goToCreateTicket"
                class="flex-1 max-w-xs bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
              >
                <Plus class="h-5 w-5 inline mr-2" aria-hidden="true" />
                Create New Ticket
              </button>
              <button 
                @click="logout"
                class="flex-1 max-w-xs bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 font-medium text-center focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="tickets.length === 0" class="bg-white rounded-2xl shadow-lg border-0 text-center py-16">
          <div class="p-6">
            <div 
              class="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" 
              aria-hidden="true"
            >
              <Ticket class="w-16 h-16" />
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-2">
              No tickets yet
            </h2>
            <p class="text-gray-600 mb-6 max-w-md mx-auto">
              Get started by creating your first support ticket. Track issues, manage priorities, and resolve problems efficiently.
            </p>
            <button 
              @click="goToCreateTicket"
              class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <Plus class="h-5 w-5 inline mr-2" aria-hidden="true" />
              Create Your First Ticket
            </button>
          </div>
        </div>

        
        <!-- <div class="fixed -z-10 top-1/4 right-1/4 w-64 h-64 bg-purple-100 rounded-full opacity-20 blur-3xl"></div>
        <div class="fixed -z-10 bottom-1/4 left-1/4 w-48 h-48 bg-blue-100 rounded-full opacity-30 blur-2xl"></div> -->
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { toast } from 'vue-sonner'
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import { Ticket, Plus } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const tickets = ref([])

const getStorageKey = () => {
  if (!authStore.session?.value) return null
  return `ticketapp_tickets_${authStore.session.value.email}`
}

const loadTickets = () => {
  console.log('📊 Loading tickets for dashboard...')
  const key = getStorageKey()
  if (!key) {
    console.log('❌ No storage key found for dashboard')
    return
  }

  const stored = localStorage.getItem(key)
  console.log('📦 Dashboard - Raw storage data:', stored)
  
  if (stored) {
    try {
      const parsedTickets = JSON.parse(stored)
      console.log('✅ Dashboard - Parsed tickets:', parsedTickets)
      // Normalize ticket status to ensure consistency
      tickets.value = parsedTickets.map(ticket => ({
        ...ticket,
        status: normalizeStatus(ticket.status)
      }))
      console.log('🎉 Dashboard - Tickets loaded:', tickets.value.length, 'tickets')
    } catch (error) {
      console.error('❌ Dashboard - Error parsing tickets:', error)
      toast.error('Failed to load tickets')
      tickets.value = []
    }
  } else {
    console.log('ℹ️ Dashboard - No tickets found in storage')
    tickets.value = []
  }
}


const normalizeStatus = (status) => {
  switch (status) {
    case 'in-progress':
    case 'in_progress':
      return 'in_progress'
    case 'open':
      return 'open'
    case 'closed':
      return 'closed'
    default:
      return 'open'
  }
}

const getStatusColor = (status) => {
  switch (status) {
    case 'open':
      return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' }
    case 'in_progress':
      return { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' }
    case 'closed':
      return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' }
    default:
      return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' }
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Compute statistics from the tickets
const ticketStats = computed(() => {
  const allTickets = tickets.value
  console.log('📈 Calculating stats from tickets:', allTickets)
  
  return {
    total: allTickets.length,
    open: allTickets.filter((t) => t.status === "open").length,
    in_progress: allTickets.filter((t) => t.status === "in_progress").length,
    closed: allTickets.filter((t) => t.status === "closed").length,
  }
})

// Recent tickets (last 5)
const recentTickets = computed(() => {
  return [...tickets.value]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
})

const userName = computed(() => authStore.user?.value?.name || 'User')

const goToTickets = () => {
  router.push('/tickets')
}

const goToCreateTicket = () => {
  router.push('/tickets?create=new')
}

const logout = () => {
  authStore.logout()
  toast.success('You have been logged out successfully')
  router.push('/')
}

onMounted(() => {
  console.log('🏠 Dashboard mounted')
  authStore.initializeAuth()
  
  if (!authStore.isAuthenticated?.value) {
    toast.error('Your session has expired — please log in again.')
    router.push('/login')
  } else {
    loadTickets()
  }
})
</script>