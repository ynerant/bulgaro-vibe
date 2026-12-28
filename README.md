# Bulgaro

**Bulgaro est un test pour voir ce qu’un LLM est capable de faire aujourd’hui.**

Application web gamifiée pour apprendre le bulgare depuis le français. Le dépôt est privé et sert de démonstration technique : toute la progression est stockée localement, sans backend.

## Fonctionnalités

- 22 unités, 200 leçons, 2 400 exercices et 12 exercices par leçon.
- Exercices de choix, association, écoute et composition de phrases.
- Huit cours théoriques approfondis : 10 sections par cours, 226 exemples de section + 160 exemples d’approfondissement (386 exemples au total), 40 répliques de dialogue et 24 exercices de synthèse. Chaque section comprend une explication détaillée, deux exemples contrastés et un piège à éviter.
- Progression séquentielle : une leçon se débloque après la précédente, y compris pour les URL directes.
- Gamification locale : XP, gemmes virtuelles, séries, quêtes et cosmétiques.
- Vies avec recharge progressive et rechargement gratuit.
- Synthèse vocale bulgare, effets sonores et clavier cyrillique disponible.
- Mots bulgares cliquables dans les énoncés : traduction, conjugaison au présent et coloration des mots nouveaux.
- Dictionnaire complet alimenté par les leçons : onglet « Tous les mots », recherche globale et écoute.
- Carnet de favoris local : ajout depuis le dictionnaire ou les popovers, écoute et envoi groupé à la révision.
- Sauvegarde et restauration de toute la progression dans un fichier JSON validé.
- Réglage de la vitesse de la synthèse vocale bulgare.
- Raccourcis favoris et révision depuis le profil, sans alourdir la navigation principale.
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

La suite comprend 34 tests unitaires et 45 scénarios Playwright : contenu pédagogique et absence de doublons, cours théoriques et correspondance des liens, stores, progression, vies, gamification, cosmétiques, dictionnaire complet et couverture de tous les mots des leçons, favoris et révision, export/import de sauvegarde, vitesse vocale, boutique, réglages, profil, navigation, recherche, accessibilité clavier, assets PWA, animations, hors-ligne, affichage mobile, nouvelles leçons, mots interactifs et parcours complet d’une leçon.

Les tests Playwright compilent puis servent automatiquement le build de production sur `127.0.0.1:3100`, afin de tester le véritable artefact déployé, y compris le service worker hors-ligne. Pour installer le navigateur localement :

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

- `src/data/lessons.js`, `lessons-additional.js` et `curriculum.js` : unités, leçons, exercices, vocabulaire et cosmétiques.
- `src/data/courses.js`, `course-deepening.js` et `course-details.js` : cours théoriques, explications détaillées, exemples contrastés, avertissements, dialogues, exercices de synthèse et correspondance avec les leçons et exercices.
- `src/utils/dictionary.js` : traductions, formes flexionnées, conjugaisons au présent et export des entrées pour le dictionnaire complet.
- `src/utils/storage.js` et `review.js` : persistence locale sûre et file de révision.
- `src/utils/backup.js` : export, validation et restauration des sauvegardes JSON.
- `src/components/` : logo, navigation commune, quiz, mots interactifs, clavier cyrillique et cartes de leçon.
- `src/views/` : accueil, leçon, cours et détail d’un cours, révision, favoris, vocabulaire, boutique, profil, réglages et page 404.
- `src/stores/` : progression, gamification, vies, cosmétiques et favoris.
- `public/` : PWA, logo et icônes SVG/PNG, service worker avec précache généré au build et redirection SPA pour GitHub Pages.
- `tests/` : tests unitaires et tests Playwright.

## Contraintes

- Tout est côté client ; ne pas ajouter de backend sans demande explicite.
- Conserver une interface mobile soignée et le padding bas lié à la navigation fixe.
- Ne pas ajouter d’amis, de classements ou de paiement réel.
- Mettre à jour les tests lorsque la progression, les leçons ou le parcours changent.
