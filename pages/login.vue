<template>
  <div class="login-overlay">
    <div class="login-overlay__login">
      <logo-HR class="login-overlay__login-logo" />
      <login-card />
    </div>
    <div class="login-overlay__img" />
  </div>
</template>

<script>
definePageMeta({
    layout: 'login',
    // middleware: 'auth',
})
</script>

<style lang="scss">

.login-overlay {
  position: relative;
  width: 100%;
  display: flex;
  height: 100vh;

  &__login {
    width: 40%;
    padding: 20vh 5%;

    &-logo {
        padding-top: 24px;
        display: flex;
        justify-content: center
    }
  }

  &__img {
    background-image: url('~/assets/img/photo-background.jpg');
    background-size: cover;
    background-position: center;
    width: 60%;
    position: relative;
  }
}

@media (max-width: 1000px) {
  .p-password-input, .login-button, .login-input {
    width: 240px !important;
  }

  .login-overlay {
    flex-direction: column-reverse;

    &__login {
      width: 100%;
      height: 60%;
      padding: 0% 5%;

      &-logo {
        display: none !important;
      }
    }

    &__img {
      width: 100%;
      height: 100%;
      display: inline-block;
      position: relative;
    }

    &__img:after {
      content: "";
      width: 100%;
      height: 100%;    
      position: absolute;
      top: 0;    
      left: 0;   
      background-image: linear-gradient(to top, #00000000, #0000003f);
    }

    &__img:before {
      content: "";
      width: 104px;
      height: 40px;
      margin: -52px 0 0 -52px;
      position: absolute;
      top: 25%;
      left: 50%;
      z-index: 10;
      background: url(~/assets/img/icons/full-main-logo.svg) 0 0 no-repeat;
    }
  }
}
</style>