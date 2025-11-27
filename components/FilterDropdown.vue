
<template>
  <div class="flex">
    <Dropdown
      v-model="selectedItems"
      :options="items"
      option-label="name"
      option-value="code"
      placeholder="Фильтр"
      class="w-full md:w-14rem"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";

const selectedItems = ref();
// import { computed } from "vue";
const items = ref([
  { name: 'Сначала новые', code: 'new' },
  { name: 'Сначала старые', code: 'old' },
]);
// const selectedItems = computed( {
// get() {
//   return this.$store.state['store.persist'].currentSendSettings;
// },
// set(value) {
//   this.$store.dispatch('store.persist/setSendSettings', value);
// },
// })
</script>

<style lang="scss" scoped>
:deep(.p-inputtext) {
  padding: 0.7rem 1rem 0.7rem 0;
}
</style>

<style lang="scss">

.p-dropdown-label {
  border: none;
  color: var(--base-gray);
}

.p-dropdown {
  border: none;
  max-width: 155px !important;
}

.p-dropdown-items {
  flex-flow: column wrap;
}

.p-dropdown-item {
  margin-right: 0px;
}

.p-dropdown-items {
  background: var(--dropdown-items-color);
}
</style>