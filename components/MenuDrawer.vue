
<template>
  <div class="conditions">
    <Sidebar 
      v-model:visible="visible"
      position="left"
    >
      <div class="search-terms-wrapper">
        <search-terms 
          @close-drawer="closeDrawer"
        />
      </div>
    </Sidebar>
    <Button
      class="burger-button"
      @click="visible = true"
    >
      <slot name="icon">
        <basic-icon
          :width="20"
          :height="20"
          :file="'burger'"
        />
      </slot>
    </Button>
    <div
      class="search-terms-counter-red"
    >
      {{ filtersCount }}
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import {useFilterStore} from "@/store/filters"

const store = useFilterStore();
const { filtersCount } = storeToRefs(store);
const visible = ref(false);

const closeDrawer = () => {
  visible.value = false;
}
</script>

<style lang="scss" scoped>
* {
  font-size: 8px;
}

.burger-button {
  border: 1px solid var(--base-light-gray);
  background: var(--white);
  padding: 0.5rem;
}

.burger-button:hover {
  background: var(--burger-button-hover-color) !important;
  color: var(--white);
  border-color: var(--base-light-gray);
}

.search-terms-wrapper {
  max-width: 400px;
}

.conditions {
  align-items: flex-start;
  display: flex;
}

.search-terms-counter-red {
  font-size: 11px;
  z-index: 2;
  margin-top: -10px;
  margin-left: -10px;
  border-radius: 20px;
  background: var(--red);
  color: var(--white);
  display: inline-flex;
  padding: 2px 6px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
}
</style>