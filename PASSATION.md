# 📌 PROJET FUTURA – Préparation UNAM 2027 (Maryse)

**Dernière mise à jour** : 11 décembre 2026
**Objectif** : Application PWA pour préparer Maryse à l'examen ECOEMS et son entrée à l'UNAM.

## 1. Stack Technique
- **Frontend** : React + TypeScript + Vite
- **Styles** : Tailwind CSS (Police Poppins)
- **État** : Zustand (persistance locale via `localStorage`)
- **PWA** : `vite-plugin-pwa` (installable, hors ligne)
- **Déploiement** : Render (Static Site lié au dépôt GitHub `mmjt2000/futura-app`)

## 2. Architecture
- `src/data/` : Leçons, questions, structure ECOEMS 2026, données de chimie.
- `src/features/` : Pages (Dashboard, Subjects, Lesson, Simulacro, Progress, Labs).
- `src/store/` : Gestion de la progression.
- `public/` : Icônes PWA (logo ECOEMS + photo Maryse).

## 3. État Actuel (COMPLET et ALIGNÉ SUR LE GUIDE OFFICIEL)
- **10 matières** structurées.
- **72 leçons complètes** avec cours, concepts, exemples et 5 questions chacune.
- **350+ questions** avec explications détaillées.
- **Simulacro chronométré** : 128 questions, 3 heures, répartition officielle ECOEMS 2026.
- **Dashboard** personnalisé pour Maryse avec guide d'utilisation.
- **Page Progrès** : leçons complétées, concepts à reforzar.
- **11 Laboratorios interactifs** :
  1. 📐 Plano Cartesiano (droites et paraboles avec carnet de calcul)
  2. 🍎 Caída Libre
  3. 📉 Plano Inclinado
  4. ⚡ Ley de Ohm
  5. ⚖️ Balanceo Químico (10 équations)
  6. ⚛️ Familias de Elementos
  7. 🧬 Transcripción ADN (5 séquences)
  8. 🧬 Cuadro de Punnett
  9. 🧠 Series Espaciales (15 exercices)
  10. 📖 Comprensión Lectora (10 textes)
  11. 🧪 Separación de Mezclas (8 défis)
- **Design** : police Poppins, cartes colorées, navigation flottante, dégradés.
- **PWA** : installable sur iPhone avec photo personnalisée.

## 4. Commandes Utiles
- Lancer en local : `npm run dev`
- Compiler : `npm run build`
- Déployer : `git add . && git commit -m "..." && git push`

## 5. Installation sur iPhone
1. Envoyer le lien Render (`https://futura-app.onrender.com`).
2. Ouvrir avec **Safari**.
3. Cliquer sur **Partager** → **Sur l'écran d'accueil**.
4. L'icône avec la photo de Maryse apparaît.

## 6. Prochaines Étapes (Post-Anniversaire)
- [ ] Mettre à jour la structure quand ECOEMS 2027 publiera sa convocatoria (prévue vers février 2027).
- [ ] Ajouter plus de questions (viser 500+).
- [ ] Envisager un mode sombre (optionnel).

## 7. Avertissement
Material de preparación y práctica. La convocatoria, guía, temario, calendario y reglas oficiales de ECOEMS 2027 deberán verificarse en los canales oficiales cuando se publiquen.