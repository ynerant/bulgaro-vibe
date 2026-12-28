# AGENTS.md

## Mission et contexte

Bulgaro est une application de test pour évaluer ce qu’un LLM peut produire aujourd’hui. C’est une application d’apprentissage du bulgare depuis le français, privée et entièrement côté client. Ne pas ajouter de backend, de comptes utilisateurs, d’amis, de classements ou de paiement avec de l’argent réel.

Le dépôt GitHub est `ynerant/bulgaro-vibe`. Le site de démonstration est déployé sur GitHub Pages.

## Commandes essentielles

```bash
npm ci
npm run dev -- --port 3000 --host 127.0.0.1
npm run icons
npm test
npm run test:e2e
npm run build
```

L’application de développement est accessible sur `http://127.0.0.1:3000/bulgaro-vibe/`. Le base Vite est `/bulgaro-vibe/`.

Pour installer Chromium localement si nécessaire :

```bash
npx playwright install --with-deps chromium
```

## Architecture

- Vue 3 avec `<script setup>` et composants `.vue`.
- Vite pour le build ; la configuration est dans `vite.config.js`.
- Pinia pour les stores dans `src/stores/`.
- Vue Router avec `createWebHistory` dans `src/router/index.js`.
- JavaScript ES modules, pas TypeScript.
- Les vues principales sont `Home.vue`, `Lesson.vue`, `Courses.vue`, `Course.vue`, `Review.vue`, `Favorites.vue`, `Vocabulary.vue`, `Shop.vue`, `Profile.vue` et `Settings.vue`. Les pages `/review` et `/favorites` restent accessibles directement et depuis le profil, mais leurs entrées ont été retirées du menu principal. `/courses` et `/courses/:id` sont accessibles depuis la navigation « Cours ».

### Contenu pédagogique

`src/data/lessons.js` exporte le catalogue complet :

- 22 unités et 200 leçons au total, dont 4 unités et 18 leçons dans `src/data/lessons-additional.js` et 14 unités et 164 leçons dans `src/data/curriculum.js`.
- Les nouvelles leçons utilisent des générateurs d’exercices homogènes ; `curriculum.js` génère aussi les phrases, les écoutes et les associations sans doublon.
- 12 exercices par leçon.
- Les types `choice`, `match`, `listen` et `order`.
- Des associations de 4 paires et des mots piégeux (`traps`) pour les compositions.
- Les cosmétiques dans le même fichier.
- `makeLesson` conserve aussi le tableau `vocabulary` de chaque leçon pour alimenter le dictionnaire et accepte `listenPhrases` pour générer deux écoutes de phrases complètes.

`src/data/courses.js`, `course-deepening.js` et `course-details.js` contiennent huit cours théoriques approfondis de dix sections chacun, soit 80 sections, 226 exemples de section + 160 exemples d’approfondissement (386 exemples au total), 40 répliques de dialogue et 24 exercices de synthèse, avec points clés et leçons associées. Chaque section possède un bloc `details` avec un paragraphe d’explication, deux exemples contrastés et un avertissement `warning`. `getCourseForLesson()` et `getCourseForExercise()` fournissent le lien contextuel affiché par `QuizComponent.vue` dans chaque exercice. `Course.vue` affiche également ce bloc « Approfondissement », les dialogues audios et les corrections dépliables des exercices de synthèse.

`src/utils/dictionary.js` construit les traductions depuis les exercices et ce vocabulaire, puis ajoute les formes flexionnées et les conjugaisons au présent. `getDictionaryEntries()` expose un export nettoyé des mots des leçons, des mots utiles et des conjugaisons ; `Vocabulary.vue` l’utilise pour l’onglet « Tous les mots » et la recherche globale. `src/components/BulgarianText.vue` rend les mots bulgares cliquables, affiche le popup de traduction et colorie les mots nouveaux pendant une leçon inachevée. Les verbes restent des tokens individuels pour que leur conjugaison soit accessible même dans une phrase.

`src/components/QuizComponent.vue` gère l’affichage et le mélange des options. `src/components/CyrillicKeyboard.vue` est disponible pour les réponses à saisir, même si les leçons actuelles privilégient les choix et les associations.

`src/components/BottomNav.vue` factorise la navigation principale et son état actif ; `src/views/NotFound.vue` gère les routes inconnues.

### État local

Tout est persisté dans `localStorage` :

- `bulgaro_progress` : leçons terminées et scores.
- `bulgaro_gamification` et `bulgaro_settings` : XP, gemmes, séries, quêtes, réglages et vitesse de synthèse vocale (`ttsRate`).
- `bulgaro_lives` : vies et dernier rechargement.
- `bulgaro_cosmetics` : cosmétiques possédés et équipés.
- `bulgaro_review` : mots à réviser, géré depuis `Lesson.vue` et `Review.vue` avec `src/utils/review.js` et `src/utils/storage.js`.
- `bulgaro_favorites` : carnet personnel géré par `src/stores/favorites.js`, accessible depuis `Vocabulary.vue`, `Favorites.vue` et les popovers.
- `src/utils/backup.js` : export/import JSON avec liste blanche des clés et validation ; l’import recharge tous les stores après restauration.

La règle de déblocage est centralisée dans `src/stores/progress.js` avec `isLessonUnlocked()`. `Home.vue` bloque les clics sur les nœuds verrouillés et `Lesson.vue` bloque aussi les URL directes.

### Interface et PWA

- `Home.vue` affiche le parcours avec une courbe SVG douce et des nœuds décalés horizontalement.
- La navigation bas est `position: fixed` ; conserver le padding bas `calc(6rem + env(safe-area-inset-bottom))` sur les conteneurs principaux.
- Le mode sombre suit `prefers-color-scheme` lorsque le réglage automatique est actif.
- `public/manifest.json`, `public/sw.js` et les icônes constituent la PWA. Le service worker est enregistré uniquement en production. Le plugin `precacheServiceWorker` de `vite.config.js` injecte dans `dist/sw.js` tous les assets du build ; la lecture du cache ignore `Vary` pour fonctionner aussi avec les modules CORS.
- `public/icons/logo.svg` est le logo complet ; `icon.svg` et `icon-maskable.svg` sont les sources des PNG 180/192/512. Régénérer les PNG avec `npm run icons`.
- `AppLogo.vue` utilise `import.meta.env.BASE_URL` pour charger le logo sans faire échouer la résolution Vite.
- Les animations du logo, du parcours et des validations sont désactivées avec `prefers-reduced-motion`.
- Les popups de traduction flottent près du mot cliqué, se repositionnent au scroll ou au redimensionnement et se ferment au clic extérieur.

### Routing GitHub Pages

Le routeur utilise HTML5 history. GitHub Pages ne réécrit pas les URL profondes vers `index.html` :

- `public/404.html` redirige vers `/bulgaro-vibe/?p=...`.
- `src/main.js` lit le paramètre `p` après `router.isReady()` et restaure la route.

Ne pas remplacer ce mécanisme par une branche `gh-pages` : le déploiement se fait par GitHub Actions.

## Tests et CI

- `npm test` exécute 34 tests Node dans `tests/*.test.js` : contenu et références pédagogiques, cours théoriques et correspondance des liens, absence de doublons, dictionnaire complet et couverture de tous les mots des leçons, progression, vies, gamification, cosmétiques, favoris, sauvegardes, vitesse vocale, stockage et assets PWA.
- `npm run test:e2e` exécute 45 scénarios Playwright avec `playwright.config.js` et les fichiers dans `tests/e2e/` : toutes les vues, navigation sans « Révision », catalogue et détail des cours, liens depuis les exercices, dictionnaire complet et recherche globale, favoris et révision, export/import JSON, vitesse vocale, recherche, clavier, dictionnaires et conjugaisons, boutique, réglages, profil, vies, assets, animations, hors-ligne, affichage mobile, rendu de toutes les leçons, nouvelle leçon complète, retries/XP et parcours complet d’une leçon.
- La configuration Playwright compile puis démarre `vite preview` sur `127.0.0.1:3100` et utilise la base `/bulgaro-vibe/` ; les tests visent donc le build de production, pas le serveur de développement.
- `.github/workflows/test.yml` exécute les tests unitaires, installe Chromium, exécute Playwright puis build sur les pull requests.
- `.github/workflows/deploy.yml` exécute les mêmes vérifications avant le build et le déploiement sur `main`.

Le sandbox ne peut pas nécessairement atteindre `github.io` : valider les changements avec le serveur Vite local et Playwright, pas seulement avec une URL publique.

## Git et GitHub

- Travailler sur une branche `vibe/` et ouvrir une pull request vers `main`.
- Ne pas créer de dépôt GitHub depuis la session.
- Faire des commits ciblés et ne pas modifier les branches ou PR sans rapport avec la tâche.
- Ne pas faire de force-push pour contourner un rejet distant.
- Après une PR ouverte, rapporter son URL et demander si la CI doit être surveillée.

## Conventions et pièges connus

- Les imports ES modules utilisés par les tests Node doivent avoir une extension `.js`, même si Vite accepterait aussi un import sans extension.
- Ne pas utiliser le swap par destructuration V8 `[a, b] = [b, a]` dans les boucles de mélange ; utiliser une variable temporaire.
- Ne pas imbriquer un `<button>` dans un autre `<button>` ; utiliser un `<div>` cliquable si nécessaire.
- Une variable CSS utilisée dans `translateX()` ou `translateY()` doit avoir une unité (`px`, `%`, etc.). Une valeur numérique seule est invalide.
- Après toute mutation d’un store persisté, appeler sa fonction de sauvegarde après la mutation, pas seulement dans une fonction appelée avant. Le test d’achat d’un gel de série a révélé ce type de bug.
- Dans la file de retry des leçons, pousser des copies `{ ...exercise }` pour déclencher le `watch` du quiz.
- Dans `Lesson.vue`, conserver `outOfLives` avant `currentExercise` dans les conditions du template.
- Conserver les tests Playwright lors de changements de navigation, de verrouillage ou de design mobile.

## Définition de terminé

Un changement est prêt lorsque le code est limité au besoin, que `npm test`, `npm run test:e2e` et `npm run build` passent, que le workflow GitHub correspondant est vert et que la PR ou le déploiement a été mis à jour.
