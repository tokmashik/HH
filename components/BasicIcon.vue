<template>
  <component
    :is="`svgo-${file}`"
    :style="{ width: width + 'px' || 'auto', height: height + 'px' || 'auto' }"
    filled
  />
</template>

<script setup>
defineProps({
  file: { 
    type: String, 
    default: '' 
  },
  width: { 
    type: [Number, String], 
    default: 0 
  },
  height: { 
    type: [Number, String], 
    default: 0 
  },
  color: { 
    type: String, 
    default: '#000'
  },
})
</script>
