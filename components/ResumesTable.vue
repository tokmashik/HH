<template>
  <div class="main-container">
    <div class="create-line-right"> 
      <div class="resume-count"> 
        <!-- Примечание: исп pluralize или другую библиотеку -->
        <h1>В поисках работы {{ resumes.found }} {{ declination }}</h1>
        <!-- Примечание: разобраться что за бесплатные запросы, мб закоментить на время  -->
        <!-- Примечание: Предлагаю оставить пока так, как бэк появится быстро сделаем  -->
        <p class="resume-free-count">
          Бесплатных запросов: 6
        </p>
      </div> 
      <div class="filterAndBurger">
        <div class="filter-dropdown">
          <filter-dropdown />
        </div>
        <div class="burger-menu">
          <menu-drawer />
        </div>
      </div>
      <ScrollPanel class="scroll-panel">
        <employee-card 
          v-for="resume in resumes.items"
          :key="resume.id"
          :resume="resume"
          class="employee-card"
        />
        <ScrollTop
          class="scroll-top"
          target="parent"
          :threshold="100"
          icon="pi pi-arrow-up"
        />
      </ScrollPanel>
    </div>
    <div class="search-terms-right-bar">
      <search-terms />
    </div>
  </div>
</template>

<script setup>
import { resumes } from '@/assets/mock/resumes.js'
import { computed } from "vue";

const declination = computed(() => {
  if (resumes.found === 1) return 'сотрудник'
  if (5 < resumes.found < 20 ) return 'сотрудников'
  if (1 < resumes.found < 4 ) return 'сотрудника'
  console.log(resumes.found);
  return 'сотрудник'
})
// const resumes = ref({
//   found: 0,
//   items: [],
// });
onMounted(async () => {
  await nextTick(async () => {
    const { data } = await useAuthFetch('/api/resumes/', {
      method: 'GET',
    })
    resumes.value = data.value.data;
    console.log(data.value.data.found, 'found')
  })
});
</script>

<style lang="scss">
.scroll-panel {
  width: 100%;
  height: 77vh
}

.scroll-top {
  margin-right: 20px;
  background: var(--base-green);
  height: 35px;
  width: 35px;
}

.main-container {
  display:flex;
}

.resume-count {
  display:flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 15px;
}

.resume-free-count {
  right: 0;
  color: var(--input-text);
  margin-right: 25px;
  user-select: none;
}

.filter-dropdown {
  // margin-left: 10px;
  display: flex;
  width: 57%;
  justify-content: space-between;
  margin-bottom: 20px;
  // max-width: 830px;
}

.employee-card {
  // max-width: 830px;
  padding: 0px 25px 20px 0px;
}
</style>