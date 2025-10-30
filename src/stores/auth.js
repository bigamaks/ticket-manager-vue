import { ref, computed } from 'vue'

let authStoreInstance = null

function createAuthStore() {
  const user = ref(null)
  const session = ref(null)
  const error = ref(null)

  const initializeAuth = () => {
    const savedSession = localStorage.getItem('ticketapp_session')
    const savedUsers = localStorage.getItem('ticket-users')

    if (savedSession) {
      session.value = JSON.parse(savedSession)
      const users = savedUsers ? JSON.parse(savedUsers) : []
      const currentUser = users.find(u => u.email === session.value.email)
      if (currentUser) user.value = currentUser
    }
  }

  const clearError = () => {
    error.value = null
  }

  const isAuthenticated = computed(() => !!session.value)

  const login = (email, password) => {
    clearError()
    const usersList = JSON.parse(localStorage.getItem('ticket-users') || '[]')
    const foundUser = usersList.find(u => u.email === email && u.password === password)
    
    if (!foundUser) {
      error.value = 'Invalid email or password'
      return false
    }

    user.value = foundUser
    session.value = { email: foundUser.email, name: foundUser.name }
    localStorage.setItem('ticketapp_session', JSON.stringify(session.value))
    return true
  }

  const signup = (name, email, password) => {
    clearError()
    const usersList = JSON.parse(localStorage.getItem('ticket-users') || '[]')
    
    if (usersList.find(u => u.email === email)) {
      error.value = 'Email already exists'
      return false
    }

    const newUser = { name, email, password }
    usersList.push(newUser)
    localStorage.setItem('ticket-users', JSON.stringify(usersList))

    user.value = newUser
    session.value = { name, email }
    localStorage.setItem('ticketapp_session', JSON.stringify(session.value))
    return true
  }

  const logout = () => {
    user.value = null
    session.value = null
    error.value = null
    localStorage.removeItem('ticketapp_session')
  }

  return {
    user: computed(() => user.value),
    session: computed(() => session.value),
    isAuthenticated,
    error: computed(() => error.value),
    initializeAuth,
    login,
    signup,
    logout,
    clearError
  }
}

export function useAuthStore() {
  if (!authStoreInstance) {
    authStoreInstance = createAuthStore()
  }
  return authStoreInstance
}