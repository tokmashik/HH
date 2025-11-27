<template>
  <div class="app">
    <TheNavigation />
    <div class="container">
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  meta: [{
    name: "viewport", 
    content: "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
  }]
})
</script>

<style>
.container {
  margin: 14px auto 0;
}
</style>