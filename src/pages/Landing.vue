<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    
    <main class="flex-1">
      <section class="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <WaveBackground />
        <DecorativeCircle size="400px" color="#3b82f6" top="-100px" right="-100px" />
        <DecorativeCircle size="300px" color="#8b5cf6" bottom="-50px" left="-50px" />

        <div class="max-w-[1440px] mx-auto relative z-10">
          <div class="text-center mb-12">
            <h1 class="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Manage Your Tickets with Ease
            </h1>
            <p class="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Clear Desk is a modern ticket management system designed to help you organize,
              track, and resolve issues efficiently.
            </p>
            <div class="flex gap-4 justify-center flex-wrap">
              <RouterLink to="/signup">
                <Button  size="lg" class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-lg">Get Started</Button>
              </RouterLink>
              <RouterLink to="/login">
                <Button  variant="outline" size="lg" class="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg">Sign In</Button>
              </RouterLink>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <Card>
              <CardContent class="pt-6">
                <Ticket class="w-12 h-12 text-primary mb-4" />
                <h3 class="text-lg font-semibold text-foreground mb-2">Easy Tracking</h3>
                <p class="text-muted-foreground">
                  Track all your tickets in one place with real-time updates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent class="pt-6">
                <CheckCircle class="w-12 h-12 text-success mb-4" />
                <h3 class="text-lg font-semibold text-foreground mb-2">Quick Resolution</h3>
                <p class="text-muted-foreground">
                  Resolve issues faster with organized ticket management.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent class="pt-6">
                <Clock class="w-12 h-12 text-secondary mb-4" />
                <h3 class="text-lg font-semibold text-foreground mb-2">Time Efficient</h3>
                <p class="text-muted-foreground">
                  Save time with automated workflows and smart prioritization.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Header from '@/components/Layout/Header.vue'
import Footer from '@/components/Layout/Footer.vue'
import WaveBackground from '@/components/Decorative/WaveBackground.vue'
import DecorativeCircle from '@/components/Decorative/DecorativeCircle.vue'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'
import { Ticket, CheckCircle, Clock } from 'lucide-vue-next'
</script>
