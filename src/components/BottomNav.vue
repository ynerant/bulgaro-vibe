<template>
  <nav class="bottom-nav" aria-label="Navigation principale">
    <RouterLink
      to="/"
      class="nav-item"
      :class="{ active: isActive('/') }"
      :aria-current="isActive('/') ? 'page' : undefined"
    >
      <span class="nav-icon" aria-hidden="true">🏠</span>
      <span>Accueil</span>
    </RouterLink>
    <RouterLink
      to="/vocabulary"
      class="nav-item"
      :class="{ active: isActive('/vocabulary') }"
      :aria-current="isActive('/vocabulary') ? 'page' : undefined"
    >
      <span class="nav-icon" aria-hidden="true">📖</span>
      <span>Dico</span>
    </RouterLink>
    <RouterLink
      to="/courses"
      class="nav-item"
      :class="{ active: isActive('/courses') }"
      :aria-current="isActive('/courses') ? 'page' : undefined"
    >
      <span class="nav-icon" aria-hidden="true">📚</span>
      <span>Cours</span>
    </RouterLink>
    <RouterLink
      to="/profile"
      class="nav-item"
      :class="{ active: isActive('/profile') }"
      :aria-current="isActive('/profile') ? 'page' : undefined"
    >
      <span class="nav-icon" aria-hidden="true">👤</span>
      <span>Profil</span>
    </RouterLink>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  padding: 0.5rem;
  padding-bottom: calc(0.5rem + env(safe-area-inset-bottom));
  background: var(--color-card);
  border-top: 2px solid var(--color-border);
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem;
  color: var(--color-text-light);
  border-radius: var(--radius-sm);
  text-decoration: none;
}

.nav-item.active {
  color: var(--color-secondary);
}

.nav-icon {
  font-size: 1.5rem;
}

.nav-item span:last-child {
  font-size: 0.75rem;
}
</style>
