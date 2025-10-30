<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <Header />

    <main class="flex-1 px-4 sm:px-6 lg:px-8 py-8">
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

      <!-- Decorative Circles -->
      <div class="absolute top-20 -right-20 w-64 h-64 bg-blue-100 rounded-full opacity-30"></div>
      <div class="absolute bottom-20 -left-16 w-48 h-48 bg-purple-100 rounded-full opacity-40"></div>

      <!-- 1440px Container -->
      <div class="max-w-[1440px] mx-auto relative z-10">
        <!-- Header Section -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div class="mb-4 sm:mb-0">
            <h1 class="text-3xl font-bold text-gray-900">Ticket Management</h1>
            <p class="text-gray-600 mt-2">Manage and track all your support tickets efficiently</p>
          </div>
          <button 
            @click="openCreateModal"
            class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Create Ticket
          </button>
        </div>

        <!-- Statistics Overview -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div class="bg-white rounded-xl shadow-lg border-0 p-4 text-center">
            <div class="text-2xl font-bold text-blue-600">{{ tickets.length }}</div>
            <div class="text-gray-600 text-sm">Total Tickets</div>
          </div>
          <div class="bg-white rounded-xl shadow-lg border-0 p-4 text-center">
            <div class="text-2xl font-bold text-green-600">{{ openTicketsCount }}</div>
            <div class="text-gray-600 text-sm">Open</div>
          </div>
          <div class="bg-white rounded-xl shadow-lg border-0 p-4 text-center">
            <div class="text-2xl font-bold text-amber-600">{{ inProgressTicketsCount }}</div>
            <div class="text-gray-600 text-sm">In Progress</div>
          </div>
          <div class="bg-white rounded-xl shadow-lg border-0 p-4 text-center">
            <div class="text-2xl font-bold text-gray-600">{{ closedTicketsCount }}</div>
            <div class="text-gray-600 text-sm">Resolved</div>
          </div>
        </div>

        <!-- Tickets List -->
        <div v-if="tickets.length > 0" class="space-y-6">
          <div 
            v-for="ticket in tickets" 
            :key="ticket.id" 
            class="bg-white border-0 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6"
          >
            <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-3 mb-3">
                  <h3 class="text-xl font-semibold text-gray-900 truncate">{{ ticket.title }}</h3>
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-sm font-medium border',
                      ticket.status === 'open'
                        ? 'bg-green-100 text-green-800 border-green-200'
                        : ticket.status === 'in_progress'
                          ? 'bg-amber-100 text-amber-800 border-amber-200'
                          : 'bg-gray-100 text-gray-800 border-gray-200',
                    ]"
                  >
                    {{ ticket.status === 'in_progress' ? 'In Progress' : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1) }}
                  </span>
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-sm font-medium border',
                      ticket.priority === 'high'
                        ? 'bg-red-100 text-red-800 border-red-200'
                        : ticket.priority === 'medium'
                          ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
                          : 'bg-gray-100 text-gray-800 border-gray-200',
                    ]"
                  >
                    {{ ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1) }}
                  </span>
                </div>
                
                <p class="text-gray-600 mb-4 leading-relaxed">
                  {{ ticket.description || 'No description provided' }}
                </p>
                
                <div class="flex items-center gap-4 text-sm text-gray-500">
                  <span class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    {{ formatDate(ticket.createdAt) }}
                  </span>
                  <span>•</span>
                  <span>ID: {{ ticket.id.slice(-8) }}</span>
                </div>
              </div>
              
              <div class="flex gap-3 flex-shrink-0">
                <button 
                  @click="editTicket(ticket)"
                  class="px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-medium transition-colors flex items-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                  </svg>
                  Edit
                </button>
                <button 
                  @click="deleteTicket(ticket.id)"
                  class="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors flex items-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-16 bg-white rounded-2xl shadow-lg border-0">
          <div class="w-24 h-24 text-gray-300 mx-auto mb-6">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-full h-full">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">No tickets yet</h3>
          <p class="text-gray-600 mb-6 text-lg max-w-md mx-auto">
            Get started by creating your first support ticket. Track issues, manage priorities, and resolve problems efficiently.
          </p>
          <button 
            @click="openCreateModal"
            class="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 font-medium text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 mx-auto"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Create Your First Ticket
          </button>
        </div>
      </div>
    </main>

    <!-- Ticket Modal -->
    <TicketModal
      :is-open="modalOpen"
      :ticket="selectedTicket"
      @close="closeModal"
      @submit="handleTicketSubmit"
    />

    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { toast } from 'vue-sonner'
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import TicketModal from '@/components/Modals/TicketModal.vue'

const router = useRouter()
const authStore = useAuthStore()

const modalOpen = ref(false)
const selectedTicket = ref(null)
const tickets = ref([])

// Computed properties for statistics
const openTicketsCount = computed(() => 
  tickets.value.filter(ticket => ticket.status === 'open').length
)

const inProgressTicketsCount = computed(() => 
  tickets.value.filter(ticket => ticket.status === 'in_progress').length
)

const closedTicketsCount = computed(() => 
  tickets.value.filter(ticket => ticket.status === 'closed').length
)

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStorageKey = () => {
  if (!authStore.session?.value) return null
  return `ticketapp_tickets_${authStore.session.value.email}`
}

const loadTicketsFromStorage = () => {
  console.log('🔄 Loading tickets from storage...')
  const key = getStorageKey()
  if (!key) {
    console.log('❌ No storage key found')
    toast.error('Authentication required to load tickets')
    return
  }

  const stored = localStorage.getItem(key)
  
  if (stored) {
    try {
      const parsedTickets = JSON.parse(stored)
      tickets.value = parsedTickets
      console.log('✅ Tickets loaded successfully:', tickets.value.length, 'tickets')
    } catch (error) {
      console.error('❌ Error parsing tickets:', error)
      toast.error('Failed to load tickets from storage')
      tickets.value = []
    }
  } else {
    console.log('ℹ️ No tickets found in storage')
    tickets.value = []
  }
}

const saveTicketsToStorage = (ticketsArray) => {
  const key = getStorageKey()
  if (!key) {
    toast.error('Unable to save tickets - authentication required')
    return
  }
  
  console.log('💾 Saving tickets to storage:', ticketsArray)
  localStorage.setItem(key, JSON.stringify(ticketsArray))
  tickets.value = ticketsArray
}

const openCreateModal = () => {
  console.log('📝 Opening create modal')
  selectedTicket.value = null
  modalOpen.value = true
}

const editTicket = (ticket) => {
  console.log('✏️ Editing ticket:', ticket)
  selectedTicket.value = { ...ticket }
  modalOpen.value = true
}

const closeModal = () => {
  console.log('🔒 Closing modal')
  modalOpen.value = false
  selectedTicket.value = null
}

const handleTicketSubmit = (formData) => {
  console.log('🚀 Handling ticket submission')
  
  try {
    if (selectedTicket.value) {
      // Update existing ticket
      const updatedTickets = tickets.value.map(ticket => 
        ticket.id === selectedTicket.value.id 
          ? { ...ticket, ...formData }
          : ticket
      )
      saveTicketsToStorage(updatedTickets)
      toast.success('Ticket updated successfully!')
    } else {
      // Create new ticket
      const newTicket = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
      }
      
      const updatedTickets = [...tickets.value, newTicket]
      saveTicketsToStorage(updatedTickets)
      toast.success('Ticket created successfully!')
    }
    
    closeModal()
  } catch (error) {
    console.error('❌ ERROR in handleTicketSubmit:', error)
    toast.error('Failed to save ticket. Please try again.')
  }
}

const deleteTicket = (id) => {
  console.log('🗑️ Deleting ticket:', id)
  if (confirm('Are you sure you want to delete this ticket? This action cannot be undone.')) {
    const updatedTickets = tickets.value.filter(ticket => ticket.id !== id)
    saveTicketsToStorage(updatedTickets)
    toast.success('Ticket deleted successfully!')
  }
}

onMounted(() => {
  console.log('🎯 Tickets component mounted')
  authStore.initializeAuth()
  
  if (!authStore.isAuthenticated?.value) {
    console.log('🔐 Not authenticated, redirecting to login')
    toast.error('Your session has expired — please log in again.')
    router.push('/login')
  } else {
    console.log('✅ Authenticated, loading tickets')
    loadTicketsFromStorage()
  }
})
</script>