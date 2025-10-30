<template>
  <div class="absolute inset-0 overflow-hidden pointer-events-none">
    <svg
      class="absolute w-full h-full"
      viewBox="0 0 1200 600"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: #3b82f6; stop-opacity: 0.1" />
          <stop offset="100%" style="stop-color: #3b82f6; stop-opacity: 0" />
        </linearGradient>
      </defs>
      <path
        d="M0,300 Q300,250 600,300 T1200,300 L1200,600 L0,600 Z"
        fill="url(#wave-gradient)"
      />
    </svg>
  </div>
</template>
