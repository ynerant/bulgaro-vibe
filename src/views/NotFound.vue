<template>
  <main class="not-found">
    <section class="not-found-card">
      <span class="not-found-icon" aria-hidden="true">🧭</span>
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page de Bulgaro.</p>
      <RouterLink to="/" class="btn-primary">Retour à l’accueil</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: var(--color-bg-alt);
}

.not-found-card {
  max-width: 32rem;
  padding: 2.5rem 1.5rem;
  text-align: center;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.not-found-icon {
  display: block;
  margin-bottom: 1rem;
  font-size: 3rem;
}

.not-found-card p {
  margin: 0.75rem 0 1.5rem;
  color: var(--color-text-light);
}

.btn-primary {
  display: inline-block;
  padding: 0.85rem 1.5rem;
  color: white;
  font-weight: 700;
  background: var(--color-primary);
  border-radius: var(--radius-md);
}
</style>
