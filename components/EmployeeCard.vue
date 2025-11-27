<template>
  <!-- <div v-animateonscroll="{ enterClass: 'fadein', leaveClass: 'fadeout' }"> -->
  <div>
    <div class="personal-card">
      <div class="p-card-left">
        <Image
          v-if="resume.photo"
          :src="resume.photo['100']"
          width="140"
          heigth="140"
          :pt="{
            image: {
              class: ['p-card-left__photo']
            }
          }"
        />
        <basic-icon 
          v-else
          :width="140"
          :height="140"
          :file="'user'"
        />
      </div>
      <div class="p-card-button">
        <a 
          :href="resume.alternate_url"
          target="_blank"
        >
          <Button
            class="p-card-left__button"
          >
            Смотреть резюме
          </Button>
        </a>
      </div>
      <div class="information">
        <div>
          <p class="information__name">
            {{ resume.last_name }} {{ resume.first_name }} {{ resume.middle_name }}
          </p>
        </div>
        <div>
          <p class="information__position">
            <!-- {{ resume }} -->
            Инженер-конструктор, инженерно-технический работник
          </p>
        </div>
        <div>
          <p
            v-if="resume.salary"
            class="information__salary"
          >
            {{ userV }} 
            {{ resume.salary.amount }} {{ resume.salary.currency }} ₽
          </p>
          <p class="information__title">
            Последнее место работы
          </p>
          <p class="information__last-place-of-work">
            <!-- {{ resume.experience[0].company }} -->
            ООО «Сибирская электротехническая компания» - Октябрь 2008 — по настоящее время по настоящее время по настоящее время по настоящее время
          </p>
          <p class="mb-3">
            Ведущий инженер-конструктор
          </p>
        </div>
        <div>
          <span class="information__response-date">
            Отклик 7 сентября 2023
          </span>
          <span class="information__title">
            · Обновлено 16 декабря 2016 · Был{{ resume.gender.id === 'female' ? 'а' : '' }} на сайте более двух недель назад
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
defineProps({
  resume: { type: Object, required: true },
});

// const userLang =  navigator.language;
const userV = computed(() => {
  // console.log(userLang);
  // let USD // определяем значения валют
  // let money = ''; // определяем контейнер для валюты 

  // if (userLang.toLowerCase == ru) {
  //   return 'RUB';
  // } else if (userLang.toLowerCase == eng) {
  //   return 'USD';
  // }
  return '';

  
})
</script>

<style lang="scss" scoped>
span {
  display: inline;
}
</style>
<style lang="scss">
.personal-card {
  padding: 20px;
  justify-content: flex-start;
  align-items: start;
  border-radius: 6px;
  border: 1px solid var(--base-border-color);
  background: var(--white);
  // max-width: 830px;
  min-width: 180px;
  min-height: 228px;
  display: grid;
}

.p-card-button {
  grid-area: column-2;
}

.p-card-left {
  width: 140px;
  padding: 0;
  grid-area: column-1;
}

.information {
  padding: 0px 20px;
  width: 100%;
  grid-area: column-3;

  &__title {
    color: var(--input-text);
    margin-bottom: 0;
  }

  &__salary {
    font-family: 'CoFoSansMedium';
  }

  &__name {
    font-size: 16px;
    font-family: 'CoFoSansMedium';
    margin-top: 0;
  }

  &__position {
    font-size: 14px;
  }
}

.employee-card-root {
  display: flex;
  flex-direction: row-reverse;
}

.p-card-left__photo {
  border-radius: 5px;
  object-fit: cover;
  width: 140px;
  height: 140px;
}

.p-card-left__button {
  margin-top: 12px;
  height: 36px;
  width: 140px;
  padding: 0.5rem 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>