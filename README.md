# Projet MFA 3 facteurs

## Présentation

Ce projet est une application web simple d’authentification multi-facteurs (MFA) réalisée en **HTML / CSS / JavaScript** pour le frontend et **Node.js / Express** pour le backend.

Le but est de sécuriser l’accès à l’application avec **3 facteurs d’authentification** :

1. **Mot de passe**
2. **Code SMS simulé**
3. **Phrase secrète**

Le projet répond au principe du MFA demandé dans le sujet, avec une interface simple, un enchaînement par étapes, des logs de sécurité et une petite partie monitoring. :contentReference[oaicite:2]{index=2}

---

## Objectif du projet

Dans un système classique, un simple mot de passe peut être insuffisant en cas de fuite, de phishing ou de brute force.  
L’objectif ici est donc de mettre en place une **authentification renforcée** avec plusieurs vérifications successives avant d’autoriser l’accès.

Cette application propose :

- une **inscription**
- une **connexion en 3 étapes**
- une **gestion de session**
- des **logs JSON** pour suivre les événements
- une **route `/metrics`** pour afficher les statistiques principales

---

## Les 3 facteurs utilisés

### Facteur 1 : mot de passe
L’utilisateur saisit son nom d’utilisateur et son mot de passe.  
Le serveur vérifie les identifiants.

### Facteur 2 : code SMS simulé
Un code à 6 chiffres est généré côté serveur.  
Pour simplifier le projet, ce code n’est pas envoyé par un vrai service SMS : il est affiché dans le terminal du backend.

### Facteur 3 : phrase secrète
L’utilisateur entre la phrase secrète choisie lors de l’inscription.  
Si elle est correcte, l’accès est accordé.

Ces 3 étapes correspondent aussi à la logique présentée dans la soutenance : mot de passe, SMS, puis phrase secrète. :contentReference[oaicite:3]{index=3}

---

## Technologies utilisées

### Frontend
- HTML
- CSS
- JavaScript natif
- `fetch()` pour communiquer avec l’API

### Backend
- Node.js
- Express
- CORS
- bcryptjs

Ces technologies correspondent à celles présentées dans le support de présentation : frontend simple, backend Express, échanges JSON entre les deux couches. :contentReference[oaicite:4]{index=4}

---

## Architecture du projet

Le projet est séparé en deux parties :

### Frontend
Le frontend contient :
- le formulaire d’inscription
- l’étape de connexion par mot de passe
- l’étape de vérification du code SMS
- l’étape de vérification de la phrase secrète
- la page de bienvenue

### Backend
Le backend contient :
- la route d’inscription
- la route de login
- la route de vérification SMS
- la route de vérification de la phrase secrète
- la route de déconnexion
- la route de monitoring `/metrics`

Architecture générale déjà cohérente avec la diapositive d’architecture de la présentation. :contentReference[oaicite:5]{index=5}

---

## Structure du projet

```bash
auth-mfa3/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   └── index.html
│
└── README.md