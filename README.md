# Bulgaro

**Bulgaro est un test pour voir ce qu’un LLM est capable de faire aujourd’hui.**

Application web gamifiée pour apprendre le bulgare depuis le français. Le dépôt est privé et sert de démonstration technique : toute la progression est stockée localement, sans backend.

## Fonctionnalités

- 8 unités, 36 leçons et 12 exercices par leçon.
- Exercices de choix, association, écoute et composition de phrases.
- Progression séquentielle : une leçon se débloque après la précédente, y compris pour les URL directes.
- Gamification locale : XP, gemmes virtuelles, séries, quêtes et cosmétiques.
- Vies avec recharge progressive et rechargement gratuit.
- Synthèse vocale bulgare, effets sonores et clavier cyrillique disponible.
- Mots bulgares cliquables dans les énoncés : traduction, conjugaison au présent et coloration des mots nouveaux.
- Navigation principale simplifiée, sans entrée « Révision ».
- Interface mobile, mode sombre automatique et PWA.
- Identité visuelle custom : logo SVG, icônes PWA 180/192/512, variante maskable et animations avec respect de `prefers-reduced-motion`.
- Aucun système d’amis, de classement ou de microtransaction avec de l’argent réel.

## Stack

- Vue 3 + Vite
- Pinia pour l’état local
- Vue Router avec HTML5 history
- Node test runner pour les tests unitaires
- Playwright pour les tests end-to-end

## Démarrage

```bash
npm ci
npm run dev -- --port 3000 --host 127.0.0.1
```

Ouvrir `http://127.0.0.1:3000/bulgaro-vibe/`. Le base Vite est `/bulgaro-vibe/`.

## Vérifications

```bash
npm test
npm run test:e2e
npm run build
```

La suite comprend 16 tests unitaires et 28 scénarios Playwright : contenu pédagogique, stores, progression, vies, gamification, cosmétiques, dictionnaire et couverture de tous les mots des leçons, révision, boutique, réglages, profil, navigation, assets PWA, animations, nouvelles leçons, mots interactifs et parcours complet d’une leçon.

Les tests Playwright démarrent automatiquement le serveur Vite local. Pour installer le navigateur localement :

```bash
npx playwright install --with-deps chromium
```

Pour régénérer les icônes PNG depuis les SVG :

```bash
npm run icons
```

## Déploiement

Le site est déployé sur GitHub Pages via GitHub Actions, sans branche `gh-pages` :

- `.github/workflows/test.yml` exécute les tests et le build sur les pull requests.
- `.github/workflows/deploy.yml` exécute les tests et le build avant de déployer `dist/` sur `main`.

Site : https://ynerant.github.io/bulgaro-vibe/

## Structure

- `src/data/lessons.js` et `lessons-additional.js` : unités, leçons, exercices, vocabulaire et cosmétiques.
- `src/utils/dictionary.js` : traductions, formes flexionnées et conjugaisons au présent.
- `src/components/` : logo, quiz, mots interactifs, clavier cyrillique et cartes de leçon.
- `src/views/` : accueil, leçon, révision, vocabulaire, boutique, profil et réglages.
- `src/stores/` : progression, gamification, vies et cosmétiques.
- `public/` : PWA, logo et icônes SVG/PNG, service worker et redirection SPA pour GitHub Pages.
- `tests/` : tests unitaires et tests Playwright.

## Contraintes

- Tout est côté client ; ne pas ajouter de backend sans demande explicite.
- Conserver une interface mobile soignée et le padding bas lié à la navigation fixe.
- Ne pas ajouter d’amis, de classements ou de paiement réel.
- Mettre à jour les tests lorsque la progression, les leçons ou le parcours changent.
