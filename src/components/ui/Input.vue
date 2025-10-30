<template>
  <input
    :type="type"
    :placeholder="placeholder"
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
    :class="[
      'w-full px-4 py-2 border border-gray-300 rounded-lg',
      'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
      'transition-colors duration-200',
      error && 'border-destructive focus:ring-destructive',
    ]"
  />
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'text',
  },
  placeholder: String,
  modelValue: String,
  error: Boolean,
})

defineEmits(['update:modelValue'])
</script>
