import { ref, computed } from "vue"
import { useAuthStore } from "./auth.js"

let ticketStoreInstance = null

function createTicketStore(authStore) {
  const tickets = ref([])

  const getTicketsKey = () => {
    if (!authStore.session?.value) return null
    return `ticketapp_tickets_${authStore.session.value.email}`
  }

  const loadTickets = () => {
    const key = getTicketsKey()
    if (!key) return

    const stored = localStorage.getItem(key)
    console.log('🔍 Loading tickets from localStorage:', stored)
    if (stored) {
      try {
        tickets.value = JSON.parse(stored)
        console.log('✅ Tickets loaded successfully:', tickets.value.length, 'tickets')
      } catch (error) {
        console.error('❌ Error parsing tickets:', error)
        tickets.value = []
      }
    } else {
      tickets.value = []
      console.log('ℹ️ No tickets found in localStorage')
    }
  }

  const saveTickets = () => {
    const key = getTicketsKey()
    if (!key) return
    localStorage.setItem(key, JSON.stringify(tickets.value))
    console.log('💾 Tickets saved to localStorage:', tickets.value.length, 'tickets')
  }

  const addTicket = (ticketData) => {
    console.log('🎫 Adding new ticket:', ticketData)
    
    const newTicket = {
      id: Date.now().toString(),
      ...ticketData,
      createdAt: new Date().toISOString(),
    }
    
    // Create new array to ensure reactivity
    tickets.value = [...tickets.value, newTicket]
    saveTickets()
    
    console.log('✅ Ticket added successfully. Total tickets:', tickets.value.length)
    return newTicket
  }

  const updateTicket = (id, updates) => {
    const index = tickets.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      const updatedTickets = [...tickets.value]
      updatedTickets[index] = { ...updatedTickets[index], ...updates }
      tickets.value = updatedTickets
      saveTickets()
    }
  }

  const deleteTicket = (id) => {
    tickets.value = tickets.value.filter((t) => t.id !== id)
    saveTickets()
  }

  const getTicketStats = computed(() => {
    const allTickets = tickets.value
    return {
      total: allTickets.length,
      open: allTickets.filter((t) => t.status === "open").length,
      in_progress: allTickets.filter((t) => t.status === "in_progress").length,
      closed: allTickets.filter((t) => t.status === "closed").length,
    }
  })

  return {
    tickets: computed(() => tickets.value),
    getTicketStats,
    loadTickets,
    addTicket,
    updateTicket,
    deleteTicket,
  }
}

export function useTicketStore() {
  const authStore = useAuthStore()
  if (!ticketStoreInstance) {
    ticketStoreInstance = createTicketStore(authStore)
  }
  return ticketStoreInstance
}