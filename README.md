# Gestion Étudiants et Formations

Application Full Stack de gestion des étudiants et formations développée avec Angular, Node.js, Express et MongoDB.

---

# Objectif du Projet

Le projet permet de gérer les étudiants et les formations d’un établissement universitaire à travers une application web moderne et sécurisée.

L’application offre :

- une interface frontend Angular
- une API REST backend Express
- une base de données MongoDB
- une authentification sécurisée avec JWT

---

# Technologies Utilisées

## Frontend
- Angular
- TypeScript
- SweetAlert2
- HTML / CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- multer
- cors
- dotenv

---

# Fonctionnalités

## Authentification Admin
- Connexion administrateur
- Génération de token JWT
- Protection des routes privées

---

## Gestion des Étudiants
- Ajouter un étudiant
- Modifier un étudiant
- Supprimer un étudiant
- Afficher la liste des étudiants
- Afficher les détails d’un étudiant
- Upload photo étudiant
- Recherche et filtrage

---

## Gestion des Formations
- Ajouter une formation
- Modifier une formation
- Supprimer une formation
- Afficher la liste des formations
- Afficher les détails d’une formation

---

## Validation et Sécurité
- Validation des données
- Vérification des ObjectId MongoDB
- Gestion des erreurs
- Validation email
- Protection JWT
- Hashage mot de passe avec bcrypt

---

# Architecture Générale

```txt
Frontend Angular
       ↓ HTTP
API Express.js
       ↓
Controllers
       ↓
Models Mongoose
       ↓
MongoDB
```

---

# Architecture Backend

```txt
backend/
│
├── config/
│   ├── db.js
│   └── env.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── etudiant.controller.js
│   └── formation.controller.js
│
├── middleware/
│   ├── auth.middleware.js
│   └── upload.middleware.js
│
├── models/
│   ├── admin.model.js
│   ├── etudiant.model.js
│   └── formation.model.js
│
├── routes/
│   └── index.js
│
├── uploads/
│
├── scripts/
│   └── seed.js
│
├── .env
├── app.js
└── package.json
```

---

# Architecture Frontend

```txt
frontend/
│
├── components/
│   ├── dashboard/
│   ├── etudiant/
│   ├── formation/
│   ├── login/
│   └── navbar/
│
├── services/
│   ├── api.service.ts
│   └── auth.service.ts
│
├── guards/
│   └── auth.guard.ts
│
├── interceptors/
│   └── auth.interceptor.ts
│
├── models/
│   ├── auth.model.ts
│   └── entities.ts
│
├── environments/
│   └── environment.ts
│── pages/  


```

---

# Installation Backend

## 1. Installer les dépendances

```bash
npm install
```

---

## 2. Configurer le fichier `.env`

Créer un fichier `.env` :

```env
PORT=3000
DATABASE_URL=mongodb://0.0.0.0:27017/gestion-etudiants
JWT_SECRET=gestion-etudiants-secret
```

---

## 3. Lancer MongoDB

```bash
mongod
```

---

## 4. Lancer le backend

```bash
npm start
```

Backend disponible sur :

```txt
http://localhost:3000
```

---

# Installation Frontend

## 1. Installer les dépendances

```bash
npm install
```

---

## 2. Lancer Angular

```bash
ng serve
```

Frontend disponible sur :

```txt
http://localhost:4200
```

---

# API Base URL

```txt
http://localhost:3000/api
```

---

# Routes API Principales

# Authentification


| POST | /api/auth/login |

---

# Étudiants


| GET | /api/etudiants |
| GET | /api/etudiants/:id |
| POST | /api/etudiants |
| PUT | /api/etudiants/:id |
| DELETE | /api/etudiants/:id |

---

# Formations


| GET | /api/formations |
| GET | /api/formations/:id |
| POST | /api/formations |
| PUT | /api/formations/:id |
| DELETE | /api/formations/:id |

---

# Authentification JWT

Après connexion admin, le backend retourne un token JWT.

Ce token doit être envoyé dans les routes protégées :

```txt
Authorization: Bearer TOKEN
```

Le middleware JWT vérifie ensuite l’authentification de l’utilisateur.

---

# Upload des Photos

Le projet utilise Multer pour :

- upload des images étudiants
- validation type image
- limitation taille fichier
- stockage dans `/uploads`

Formats autorisés :
- JPG
- JPEG
- PNG

---

# Validation des Données

Le backend vérifie :

- champs obligatoires
- email valide
- email unique
- ObjectId MongoDB valide
- niveaux autorisés
- taille des données

---

# Données de Démonstration

Le script `seed.js` permet de créer automatiquement :

- un administrateur
- des formations
- des étudiants

---

# Compte Administrateur

```txt
Email : admin@gmail.com
Password : admin123
```

---

# Fonctionnement Global

1. L’utilisateur utilise le frontend Angular
2. Angular envoie des requêtes HTTP
3. Express reçoit les requêtes
4. Les controllers exécutent la logique métier
5. Les models communiquent avec MongoDB
6. Les données sont retournées au frontend

---

# Fonctionnalités Techniques Réalisées

- API REST
- CRUD complet
- JWT Authentication
- Upload image
- Validation backend
- Gestion erreurs
- Relations MongoDB
- Angular Standalone Components
- Reactive Forms
- Guards et Interceptors Angular

---




# Conclusion

Ce projet m’a permis de comprendre :

- le développement Full Stack
- Angular
- Express.js
- MongoDB
- JWT Authentication
- architecture MVC
- création d’API REST
- validation et sécurité backend
- communication frontend/backend

---
