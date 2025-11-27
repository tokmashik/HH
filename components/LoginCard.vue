<template>
  <div>
    <div class="login-card">
      <p class="login-card__header">
        Войти в аккаунт
      </p>
      <div class="field">
        <div class="p-input-icon-right">
          <InputText
            id="login"
            v-model="login"
            class="login-input"
            type="email"
            placeholder="Логин"
          />
        </div>
      </div>
      <div class="field">
        <Password
          v-model="password"
          class="text"
          placeholder="Пароль"
          :feedback="false"
          toggle-mask
        >
          <slot name="showicon">
            <i class="pi pi-envelope" />
          </slot>
        </Password>
      </div>
      <!-- Примечание: на случай добавления пользовательских соглашений -->
      <!--<div class="field-checkbox">
            <Checkbox id="accept" v-model="accept" name="accept" value="Accept" />
            <label for="accept">I agree to the terms and conditions*</label>
        </div>-->
      <Button
        type="submit"
        label="Войти"
        class="mt-2 login-button"
        @click="auth"
      />
      <div class="footer-logo mt-5">
        <div class="footer-logo_text">
          Разработано как pet-проект для 
        </div>
        <a 
          href="https://cubit.su/"
          target="_blank"
        >
          <basic-icon
            class="ml-2 mt-1 cubit-logo"
            :width="70"
            :height="20"
            :file="'cubit-logo'"
          />
        </a>
      </div>
      <div class="footer-logo">
        <div class="footer-logo_text">
          Автор проекта
        </div>
        <a 
          href="https://github.com/tokmashik"
          target="_blank"
        >
          <basic-icon
            class="ml-2 mt-1 cubit-logo"
            :width="20"
            :height="20"
            :file="'github-logo'"
          />
        </a>
      </div>
    </div>
    <Toast
      position="bottom-right"
      group="headless"
      @close="visible = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const login = ref('');
const password = ref('');

const auth = () => {
  navigateTo('/');
};
// const auth = async () => {
//   try {
//     const {data, error}  = await useFetch('/api/login', {
//       method: 'POST',
//       body: {
//         login,
//         password,
//       }
//     })
//     if (error?.value?.statusCode === 401) {
//       toast.add({ severity: 'error', summary: 'Неправильный логин или пароль', group: 'headless', life: 2000 });
//       return;
//     }
//     if (data.value.data.token) localStorage.setItem('token', data.value.data.token);
//     navigateTo('/', { external: true})
//   } catch (e) {
//     console.error(e);
//   }
// }

</script>

<style lang="scss" scoped>

:deep(.p-icon) {
  margin-right: 5px;
}

:deep(.p-inputtext) {
  height: 36px;
  width: 288px;
  color: var(--base-gray);
}

.temporary-logo {
  width: 70px;
}

.cubit-logo {
  cursor: pointer;
  -webkit-transition: 0.5s;
  -moz-transition: 0.5s;
  -ms-transition: 0.5s;
  -o-transition: 0.5s;
  transition: 0.5s;
  -webkit-filter: opacity(45%) grayscale(100%);
  filter: opacity(45%) grayscale(100%);
}

.cubit-logo:hover {
  -webkit-transition: 0.5s;
  -moz-transition: 0.5s;
  -ms-transition: 0.5s;
  -o-transition: 0.5s;
  transition: 0.5s;
  -webkit-filter: opacity(60%);
  filter: opacity(60%);
}

.login-button {
  height: 36px;
  width: 288px;
}

.footer-logo {
  color: var(--input-text);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  &_text {
    margin-bottom: 0px;
  }
}
</style>

<style lang="scss">

.login-card {
  padding: 5vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  width: 100%;

  &__logo {
    display: flex;
    align-self: center;
  }

  &__header {
    font-size: 28px;
    color: var(--base-gray);
    text-align: center;
  }
}
</style>