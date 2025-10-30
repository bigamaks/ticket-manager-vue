<template>
  <div
    class="absolute rounded-full opacity-10 pointer-events-none"
    :style="{
      width: size,
      height: size,
      backgroundColor: color,
      top: top,
      right: right,
      left: left,
      bottom: bottom,
    }"
  />
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: '300px',
  },
  color: {
    type: String,
    default: '#3b82f6',
  },
  top: String,
  right: String,
  left: String,
  bottom: String,
})
</script>
