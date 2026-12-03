<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Sun circle -->
    <circle cx="22" cy="22" r="20" fill="#D93829" />
    <circle cx="22" cy="22" r="14.5" fill="#F2B705" />
    <!-- Retro angled surfboard -->
    <path
      d="M28.8 7.8C22.4 9.7 15.8 16.3 13.9 22.7C13 25.8 13.4 28.8 14.7 30.1C16 31.4 19 31.8 22.1 30.9C28.5 29 35.1 22.4 37 16C37.9 12.9 37.5 9.9 36.2 8.6C34.9 7.3 31.9 6.9 28.8 7.8Z"
      fill="#F4EDE1"
      stroke="#0C3B45"
      stroke-width="2"
    />
    <!-- Center surfboard stripe -->
    <path d="M15.2 29.6L35.6 9.2" stroke="#D93829" stroke-width="2" stroke-linecap="round" />
    <!-- Ocean wave base -->
    <path
      d="M6 31.5C11 28.5 16 34.5 22 31.5C28 28.5 33 34.5 38 31.5"
      stroke="#0C3B45"
      stroke-width="2.4"
      stroke-linecap="round"
    />
  </svg>
</template>

<script setup>
defineProps({
  size: {
    type: [Number, String],
    default: 40
  }
})
</script>
