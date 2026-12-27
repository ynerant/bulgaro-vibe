<template>
  <img class="app-logo" :src="logoSource" alt="Bulgaro" />
</template>

<script setup>
const logoSource = `${import.meta.env.BASE_URL}icons/logo.svg`
</script>

<style scoped>
.app-logo {
  display: block;
  width: 190px;
  height: 48px;
  filter: drop-shadow(0 4px 8px rgba(28, 176, 246, 0.16));
  animation: logo-entrance 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes logo-entrance {
  from {
    opacity: 0;
    transform: translateY(-8px) rotate(-3deg) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotate(0) scale(1);
  }
}
</style>
