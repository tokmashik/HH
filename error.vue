<template>
  <div class="error">
    <div v-if="error.statusCode === 500 || 404">
      <basic-icon
        :width="250"
        :height="250"
        :file="`${error.statusCode}`"
      /> 
    </div>
    <div class="status-code">
      {{ error.statusCode }}
    </div>
    <div>
      Ooops...
    </div>
    <p>{{ error.message }}</p>
    <Button @click="handleClearError">
      На главную страницу
    </Button>
  </div>
</template>

<script setup>
// eslint-disable-next-line vue/require-prop-types
defineProps(['error'])
const handleClearError = () => clearError({ redirect: '/'})
</script>

<style lang="scss" scoped>
.error {
  // user-select: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 20vh;
  background: #eefaf2;
  height: 100vh;
}

.status-code {
  font-size: 38px;
}
</style>