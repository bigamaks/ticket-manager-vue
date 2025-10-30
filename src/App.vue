<template>
  <Header />
  <RouterView />
  <Footer />
  <Toaster position="top-right" />
</template>

<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Toaster } from 'vue-sonner'

const authStore = useAuthStore()

onMounted(() => {
  authStore.initializeAuth()
})
</script>