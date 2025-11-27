<template>
  <div class="form">
    <div class="search-terms">
      <h1>
        Условия поиска
      </h1>
      <Badge
        :value="filtersCount"
      />
    </div>
    <div
      class="clear-all"
      @click="clearFilter"
    >
      <p>
        Сбросить все
      </p>
    </div>
    <div class="accordion-tab">
      <Accordion
        :multiple="true"
        :active-index="[0]"
      >
        <AccordionTab header="Компания">
          <multi-select-items
            v-model="filters.selectedCompanies"
            :selected-items-label="'Выбрано {0} компаний'"
            placeholder="Выберите организацию"
            :filter-placeholder="'Поиск по организациям'" 
            :items="companies"
            text="name"
            field="code"
            chips
          />
        </AccordionTab>
      </Accordion>
      <CancelButton 
        @click="clearCategory('company')" 
      />
    </div>
    
    <div class="accordion-tab">
      <Accordion
        :multiple="true"
        :active-index="[0]"
      >
        <AccordionTab header="Активность соискателей">
          <div class="search-terms__calendar">
            <Calendar
              v-model="filters.startDate"
              show-icon
              icon-display="input"
              class="p-inputtext-calendar"
              input-id="startDate"
            />
            <div class="right-arrow-icon">
              <basic-icon
                :width="16"
                :height="16"
                :file="'right-arrow'"
              />
            </div>
            <Calendar
              v-model="filters.endDate"
              show-icon
              icon-display="input"
              class="p-inputtext-calendar"
              input-id="endDate"
            />
          </div>
          <div
            class="mt-4 checkbox"
          >
            <Checkbox
              v-model="filters.publishResume"
              input-id="PublishResume"
              name="PublishResume"
              :binary="true"
            />
            <label
              class="publish-resume"
              for="PublishResume"
            >
              Публикация резюме
            </label>
          </div>
          <div
            class="mt-3 checkbox"
          >
            <Checkbox
              v-model="filters.resumeUpdates"
              input-id="ResumeUpdates"
              name="ResumeUpdates"
              :binary="true"
            />
            <label
              class="resume-updates"
              for="ResumeUpdates"
            >
              Обновления резюме
            </label>
          </div>
        </AccordionTab>
      </Accordion>
      <CancelButton 
        @click="clearCategory('activity')" 
      />
    </div>
    <div class="accordion-tab">
      <Accordion
        :multiple="true"
        :active-index="[0]"
      >
        <AccordionTab header="Регион">
          <multi-select-items
            v-model="filters.selectedRegions"
            :selected-items-label="'Выбрано {0} регионов'"
            placeholder="Выберите регион"
            :filter-placeholder="'Поиск по регионам'"
            chips
            :items="regions"
            text="name"
            field="id"
          />
        </AccordionTab>
      </Accordion>
      <CancelButton 
        @click="clearCategory('region')" 
      />
    </div>
    <Button 
      style="margin-left: 14px;"
      class="submit-button"
      @click="handleClick"
    >
      Применить
    </Button>
  </div>
</template>

<script setup>
const emit = defineEmits(['closeDrawer'])
import { ref } from "vue";
import {useFilterStore} from "@/store/filters"

const store = useFilterStore();
const { filters, filtersCount } = storeToRefs(store);
const {clearFilter, clearCategory} = store;
const companies = ref([
    { name: 'VTM - KZ', code: '0263' },
    { name: 'СГМК КЗ', code: '0037' },
    { name: 'АПЛ Про Лом', code: '0107' },
    { name: 'ООО "Амурский Втромет"', code: '0287' },
    { name: 'ООО "ВРП" Урал', code: '0048' }
]);
const regions = ref([
    { name: 'Сибирский федеральный округ', id: 1 },
    { name: 'Южный федеральный округ', id: 2 },
    { name: 'Другой округ', id: 3 },
    { name: 'Ещё какой-то округ', id: 4 },
    { name: 'Ну и ещё один округ', id: 5 },
]);
function handleClick() {
  emit('closeDrawer');
}
</script>

<style lang="scss">

.accordion-tab {
  display: flex;
}

.p-accordion-tab {
  border-top: 1px solid var(--base-border-color);
  padding: 15px 0;
}

.p-accordion-tab-active, .p-accordion-tab {
  width: 350px;
}

.p-multiselect-filter {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.form {
  padding: 2rem;
  width: 380px;
}

.search-terms {
  display:flex ; 
  align-items: center;


  &__calendar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

.clear-all {
  cursor: pointer;
  color: var(--input-text);
  margin-bottom: 30px;
  user-select: none;
}

.clear-all:hover {
  color: var(--base-green);
  transition: .7s;
}

.clear-all:not(:hover) {
  color: var(--input-text);
  transition: 1s;
}

.checkbox {
  display: flex;
  align-items: flex-start;
}

.publish-resume, .resume-updates {
  margin-left: 3px;
  cursor: pointer;
  user-select: none;
}
</style>