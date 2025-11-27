
<template>
  <div>
    <MultiSelect 
      :model-value="modelValue"
      :options="items"
      :selected-items-label="selectedItemsLabel"
      filter
      :filter-placeholder="filterPlaceholder"
      :option-label="text"
      :placeholder="placeholder"
      :max-selected-labels="3"
      class="w-full md:w-23rem"
      empty-filter-message="Нет результатов"
      @update:model-value="emit('update:modelValue', $event);"
    />
    <div 
      v-if="chips"
      class="chips"
    >
      <Chip 
        v-for="item in modelValue"
        :key="item[field]"
        class="chip"
      >
        <slot name="default">
          {{ item[text] }}
        </slot>
        <slot name="removeicon">
          <basic-icon
            class="cancel-icon"
            :width="16"
            :height="16"
            :file="'cancel-icon'"
            @click="removeItem(item[field])"
          />
        </slot>
      </Chip>
    </div>
  </div>
</template>

<script setup>
// import { ref } from "vue";
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  chips: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: '',
  },
  items: {
    type: Array,
    default: () => [],
  },
  field: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  modelValue: {
    type: Array,
    required: true,
  },
  selectedItemsLabel: {
    type: String,
    default: 'Выбрано {0}'
  },
  filterPlaceholder: {
    type: String,
    default: 'Поиск'
  }
})
function removeItem(code) {
  emit('update:modelValue', props.modelValue.filter((item) => item[props.field] !== code));
}
</script>

<style lang="scss">

.p-multiselect {
  width: 300px;
}

.p-multiselect-label {
  padding-left: 1rem;
}

.p-multiselect-panel {
    width: 100px;
}

.p-multiselect-item {
    align-items: flex-start;
}

.p-multiselect-items {
    flex-flow: column wrap;
    background: var(--multiselect-items-color);
}

.p-multiselect {
    border-radius: 6px;
    border: 1px solid var(--base-light-gray);
}

.p-multiselect-token {
    border-radius: 6px;
}

.chips {
  max-width: 320px;
  display: flex;
  margin-top: 8px;
  flex-wrap: wrap;
}

.chip {
  display: flex;
  align-items: center;
  margin-top: 5px;
  margin-right: 5px;
  max-height: 36px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.cancel-icon {
  margin-left: 5px;
  cursor: pointer;
}
</style>
