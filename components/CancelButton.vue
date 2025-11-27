<template>
  <div
    class="cancel"
  >
    СБРОС
  </div>
</template>

<style lang="scss">

.cancel {
  height: 40px;
  margin-top: 18px;
  padding: 1rem 0;
  font-size: 10px;
  letter-spacing: 1.56px;
  position: relative;
  left: -60px;
  cursor: pointer;
  color: var(--base-gray);
  user-select: none;
  z-index: 7;

  &:hover {
    color: var(--base-green);
    transition: .7s;
  }

  &:not(:hover) {
    color: var(--base-gray);
    transition: 1s;
  }
}
</style>