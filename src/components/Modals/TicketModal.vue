<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md" @click.stop>
      <div class="p-6">
        <h2 class="text-2xl font-bold mb-4">{{ isEditing ? 'Edit Ticket' : 'Create New Ticket' }}</h2>
        
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Title -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Title <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.title"
              type="text"
              placeholder="Ticket title"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.title }"
            />
            <p v-if="errors.title" class="text-red-500 text-sm mt-1">{{ errors.title }}</p>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="form.description"
              placeholder="Ticket description (optional)"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
            ></textarea>
          </div>

          <!-- Status -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Status <span class="text-red-500">*</span>
            </label>
            <select
              v-model="form.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              :class="{ 'border-red-500': errors.status }"
            >
              <option value="">Select Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <p v-if="errors.status" class="text-red-500 text-sm mt-1">{{ errors.status }}</p>
          </div>

          <!-- Priority -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              v-model="form.priority"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <!-- Buttons -->
          <div class="flex gap-3 justify-end pt-4">
            <button
              type="button"
              @click="handleCancel"
              class="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {{ isEditing ? 'Update' : 'Create' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  ticket: Object,
})

const emit = defineEmits(['close', 'submit'])

const form = ref({
  title: '',
  description: '',
  status: '',
  priority: 'medium',
})

const errors = ref({})

const isEditing = computed(() => !!props.ticket)

const validateForm = () => {
  errors.value = {}
  
  if (!form.value.title.trim()) {
    errors.value.title = 'Title is required'
  }
  
  if (!form.value.status) {
    errors.value.status = 'Status is required'
  } else if (!['open', 'in_progress', 'closed'].includes(form.value.status)) {
    errors.value.status = 'Status must be open, in_progress, or closed'
  }
  
  return Object.keys(errors.value).length === 0
}

const handleSubmit = () => {
  console.log('🎯 MODAL: Form submitted, validating...')
  if (validateForm()) {
    console.log('✅ MODAL: Form valid, emitting submit event with data:', form.value)
    // Emit the form data directly
    emit('submit', { 
      title: form.value.title,
      description: form.value.description,
      status: form.value.status,
      priority: form.value.priority
    })
    resetForm()
  } else {
    console.log('❌ MODAL: Form validation failed:', errors.value)
  }
}

const resetForm = () => {
  form.value = {
    title: '',
    description: '',
    status: '',
    priority: 'medium',
  }
  errors.value = {}
  console.log('🔄 MODAL: Form reset')
}

const handleCancel = () => {
  console.log('🚫 MODAL: Cancel button clicked')
  resetForm()
  emit('close')
}

// Watch for ticket prop changes (for editing)
watch(
  () => props.ticket,
  (newTicket) => {
    if (newTicket) {
      console.log('✏️ MODAL: Editing ticket, populating form:', newTicket)
      form.value = {
        title: newTicket.title || '',
        description: newTicket.description || '',
        status: newTicket.status || '',
        priority: newTicket.priority || 'medium',
      }
    } else {
      console.log('🆕 MODAL: Creating new ticket, resetting form')
      resetForm()
    }
  },
  { immediate: true }
)

// Watch for modal open/close
watch(
  () => props.isOpen,
  (isOpen) => {
    console.log('👀 MODAL: isOpen changed to:', isOpen)
    if (!isOpen) {
      resetForm()
    }
  }
)
</script>