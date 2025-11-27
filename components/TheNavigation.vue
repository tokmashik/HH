<template>
  <div class="nav">
    <logo-HR />
    <div class="nav_connection">
      <Toast
        position="bottom-right"
        group="headless"
        @close="visible = false"
      />
      <div class="connection-status">
        <span :style="connect ? 'color: var(--base-green);' : 'color: var(--red)'">
          {{ connect ? 'Подключено' : 'Не подключено' }}&nbsp
        </span>
        <span>
          к HH.ru
        </span>
      </div>
      <Button
        :class="connect ? 'button' : 'red-button'"
        label="Подключиться"
        @click="setConnection()"
      />
    </div>
  </div>
</template>

<script setup>
import { useToast } from "primevue/usetoast";
const toast = useToast();
const visible = ref(false);
const connect = ref(false);

const setConnection = async () => {
  try {
    // const { data: replaceData } = await useAuthFetch('/api/resumes/', {
    //   method: 'GET',
    // })
    // console.log('replaceData', replaceData._rawValue);
    toast.add({ severity: 'success', summary: 'Подключение установлено', group: 'headless', life: 2000 });
  } catch (e) {
    toast.add({ severity: 'error', summary: 'При подключении возникла ошибка', group: 'headless', life: 5000 });
    console.error(e);
  }
  visible.value = true;
}
</script>

<style lang="scss">
.connection-status {
  margin-right: 10px;
}

.nav {
  top: 0;
  left: 0;
  right: 0;
  height: 68px;
  padding: 0 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--base-border-color);

  &_connection {
    display: flex;
    align-items: center;
  }
}

.p-button :active, :hover, :focus {
  outline: 0;
  outline-offset: 0;
}
</style>