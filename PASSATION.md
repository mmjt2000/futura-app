# 📌 RÉSUMÉ – FUTURA (Préparation UNAM 2027 pour Maryse)

**Dernière mise à jour** : 10 décembre 2026
**Projet** : Application PWA de préparation à l'examen ECOEMS.
**Objectif** : Permettre à Maryse de réviser sur iPhone en vue de son entrée à l'UNAM en 2027.

## 1. Stack Technique
- **Framework** : React + TypeScript + Vite
- **Styles** : Tailwind CSS
- **État** : Zustand (avec persistance dans `localStorage`)
- **PWA** : `vite-plugin-pwa` (installable, fonctionne hors ligne)
- **Déploiement** : Render (Static Site lié au dépôt GitHub `mmjt2000/futura-app`)

## 2. Architecture du projet
- `src/data/` : Contient toutes les données (leçons, questions, structure ECOEMS 2026).
- `src/features/` : Les pages (Dashboard, Subjects, Lesson, Simulacro, Progress).
- `src/store/` : Gestion de la progression (leçons terminées, erreurs).
- `public/` : Icônes de l'application (photo de Maryse).

## 3. État actuel (MVP Terminé et COMPLET)
- [x] **46 leçons complètes** couvrant les 10 matières :
  - Matemáticas (6), Español (6), Habilidad Matemática (4), Habilidad Verbal (6).
  - Biología (4), Física (4), Química (4).
  - Historia (4), Geografía (4), Formación Cívica (4).
- [x] Plus de **230 questions** corrigées avec explications (basiques, intermédiaires, avancées).
- [x] Dashboard personnalisé pour Maryse (progression sur 46 leçons).
- [x] Moteur d'exercices avec correction immédiate et enregistrement des erreurs.
- [x] **Simulacro chronométré** configuré au format ECOEMS (128 questions, 3 heures).
- [x] Page "Mi progreso" avec identification des points faibles.
- [x] PWA configurée avec les icônes personnalisées (photo de Maryse).
- [x] Build de production validé et déployé sur Render.

## 4. Commandes utiles
- Lancer en local : `npm run dev`
- Compiler pour la prod : `npm run build`
- Mettre en ligne : `git add . && git commit -m "..." && git push` (Render redéploie automatiquement).

## 5. Comment installer sur l'iPhone de Maryse
1. Envoyer le lien Render à Maryse.
2. Ouvrir le lien avec **Safari**.
3. Cliquer sur **Partager** (le carré avec la flèche).
4. Choisir **"Sur l'écran d'accueil"**.
5. L'icône avec sa photo apparaîtra comme une vraie application.

## 6. Prochaines étapes (Post-Anniversaire)
- [ ] Ajouter encore plus de questions à la banque (viser 500+).
- [ ] Créer un système de "révision ciblée" qui propose automatiquement des questions basées sur les erreurs enregistrées.
- [ ] Mettre à jour la structure quand ECOEMS 2027 publiera sa convocatoria officielle.
- [ ] Ajouter un mode sombre (optionnel).

## 7. Avertissement
Material de preparación y práctica. La convocatoria, guía, temario, calendario y reglas oficiales de ECOEMS 2027 deberán verificarse en los canales oficiales cuando se publiquen.