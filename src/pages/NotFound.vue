<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    
    <main class="flex-1 flex items-center justify-center px-4">
      <div class="text-center">
        <h1 class="text-6xl font-bold text-foreground mb-4">404</h1>
        <p class="text-xl text-muted-foreground mb-8">Page not found</p>
        <RouterLink to="/">
          <Button>Go Home</Button>
        </RouterLink>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import Button from '@/components/ui/Button.vue'
</script>
