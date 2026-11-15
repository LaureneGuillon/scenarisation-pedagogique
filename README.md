# Scénarisation pédagogique

Application web de conception et de structuration de scénarios pédagogiques. Elle permet aux formateurs de planifier leurs séquences de formation, de définir des objectifs pédagogiques associés à la taxonomie de Bloom et de générer un document PDF prêt à être partagé ou imprimé.

## ✨ Fonctionnalités

### 1. Informations générales sur la formation
- Saisie du nom de la formation.
- Identification du formateur.
- Définition du public cible.

### 2. Gestion des séquences pédagogiques
- Ajout de séquences avec choix de leur catégorie :
  - **Routine** : activités récurrentes et rituels.
  - **Savoir** : transmission et acquisition de connaissances.
  - **Pause** : temps de repos et de détente.
  - **Activité** : activités pratiques et participatives.
  - **Évaluation** : vérification des acquis.
- Suppression des séquences.
- Numérotation automatique des séquences.

### 3. Planification temporelle
Chaque séquence dispose de champs permettant de définir :
- La date de réalisation.
- L'heure de début.
- L'heure de fin.
- La durée calculée automatiquement.

Le calcul de la durée prend également en charge les séquences qui se terminent après minuit.

### 4. Définition des objectifs pédagogiques

L'application propose un éditeur d'objectifs permettant de :
- Sélectionner un verbe d'action dans une liste prédéfinie.
- Rechercher un verbe grâce à un champ de recherche.
- Compléter chaque objectif avec une description.
- Ajouter ou supprimer des objectifs.
- Organiser plusieurs objectifs au sein d'une même séquence.

Les verbes sont associés aux six niveaux de la taxonomie de Bloom :

| Numéro | Niveau taxonomique |
|:---:|---|
| 1 | Connaître |
| 2 | Comprendre |
| 3 | Appliquer |
| 4 | Analyser |
| 5 | Évaluer |
| 6 | Créer |

Le niveau taxonomique correspondant aux verbes sélectionnés est automatiquement identifié et affiché sous forme de badge numérique.

Lorsqu'un même verbe apparaît dans plusieurs niveaux, il est associé à sa première occurrence dans la taxonomie.

### 5. Description des activités pédagogiques

Chaque séquence permet de renseigner les éléments suivants :

- **Actions apprenants** : activités réalisées par les participants.
- **Actions formateur** : interventions et accompagnement du formateur.
- **Contenu** : notions et thèmes abordés.
- **Ressources** : supports, outils et matériels nécessaires.
- **Productions attendues** : résultats ou livrables attendus à l'issue de la séquence.

### 6. Export au format PDF

L'application intègre une fonctionnalité d'export PDF permettant de générer un document au format A4 paysage.

Caractéristiques de l'export :
- Génération automatique du document PDF.
- Mise en page adaptée à l'impression.
- Gestion des sauts de page entre les séquences.
- Évitement des coupures de séquences lorsque leur hauteur le permet.
- Numérotation automatique des pages.
- Prise en compte des informations générales et des séquences pédagogiques.

L'export est activé uniquement lorsque les informations obligatoires sont renseignées :
- Nom de la formation.
- Nom du formateur.
- Public cible.
- Au moins une séquence pédagogique.

## 🛠️ Technologies utilisées

Le projet repose sur les technologies suivantes :

| Technologie | Utilisation |
|---|---|
| React | Construction de l'interface et gestion des composants |
| React Hooks | Gestion des états, références et effets |
| React Bootstrap | Composants et éléments d'interface |
| Bootstrap Icons | Icônes de l'application |
| PropTypes | Validation des propriétés des composants |
| html2pdf.js | Génération et export des documents PDF |
| JavaScript (ES6+) | Logique applicative |

## 📦 Installation

### Prérequis

Avant de commencer, assurez-vous de disposer de :
- Node.js
- npm

### 1. Cloner le projet

```bash
git clone <URL_DU_DEPOT>
```

### 2. Accéder au répertoire

```bash
cd <NOM_DU_PROJET>
```

### 3. Installer les dépendances

```bash
npm install
```

Installer les bibliothèques utilisées par l'application si elles ne sont pas déjà présentes dans le projet :

```bash
npm install react react-dom react-bootstrap bootstrap bootstrap-icons prop-types html2pdf.js
```

### 4. Importer les feuilles de style

Dans le point d'entrée de l'application (par exemple `main.jsx` ou `index.js`), importer les styles nécessaires :

```javascript
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
```

Les styles CSS personnalisés de l'application doivent également être chargés.

### 5. Lancer l'application

La commande de démarrage dépend de l'environnement de développement utilisé.

Pour un projet configuré avec Vite :

```bash
npm run dev
```

Pour un projet configuré avec Create React App :

```bash
npm start
```

## 🚀 Utilisation

1. Renseigner le nom de la formation.
2. Indiquer le nom du formateur.
3. Définir le public cible.
4. Cliquer sur **Ajouter une séquence**.
5. Choisir la catégorie de la séquence.
6. Définir la date, les horaires et la durée.
7. Ajouter les objectifs pédagogiques en sélectionnant les verbes d'action appropriés.
8. Compléter les actions des apprenants et du formateur.
9. Renseigner le contenu, les ressources et les productions attendues.
10. Répéter ces opérations pour chaque séquence de la formation.
11. Cliquer sur le bouton d'export PDF pour générer le document.

## 📄 Structure fonctionnelle

L'application est organisée autour de plusieurs composants React :

| Composant | Responsabilité |
|---|---|
| `IndexApp` | Composant principal, gestion des informations et des séquences |
| `SequenceCard` | Affichage et édition d'une séquence pédagogique |
| `ObjectiveEditor` | Gestion des objectifs d'une séquence |
| `ObjectiveVerbPicker` | Recherche et sélection des verbes d'action |
| `CategoryMenu` | Menu de sélection des catégories |
| `PrintableText` | Présentation des contenus destinés à l'impression |

Les données d'une séquence sont structurées autour des propriétés suivantes :

```javascript
{
  id: "...",
  date: "",
  startTime: "",
  endTime: "",
  category: "Activité",
  objectives: [
    {
      id: "...",
      verb: "",
      text: ""
    }
  ],
  content: "",
  learnerActions: "",
  trainerActions: "",
  resources: "",
  expectedWork: ""
}
```

## 🔒 Gestion des données

Les données sont actuellement gérées dans les états React (`useState`).

Aucun système de sauvegarde permanente ou de base de données n'est intégré dans cette version. Les informations saisies sont donc conservées pendant la session de l'application, mais ne sont pas automatiquement sauvegardées après un rechargement de la page.

L'export PDF permet de conserver une version du scénario pédagogique sous forme de document.

## 🔮 Améliorations envisageables

Plusieurs évolutions pourraient enrichir l'application :

- Sauvegarde automatique des scénarios pédagogiques.
- Modification et duplication de formations existantes.
- Import et export des scénarios au format JSON.
- Gestion de plusieurs formations.
- Personnalisation avancée des documents PDF.
- Ajout d'un système d'authentification.
- Partage des scénarios entre formateurs.
- Enregistrement des données dans une base de données.
- Export vers des formats complémentaires (Word, Excel).

---

**Scénarisation pédagogique** — Un outil pour structurer, organiser et formaliser efficacement les formations.