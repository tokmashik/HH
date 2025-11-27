<template>
  <NuxtLink
    class="link logo"
    to="/"
  >
    <div
      class="logo-icon"
    >
      <basic-icon
        :width="36"
        :height="36"
        :file="'main-logo'"
      />
    </div>
    <span class="header-title mt-2">
      HR.HH
    </span>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.logo {
  display: flex;
  gap: 10px;
}
</style>