# DigitalFlow - Plateforme de Vente de Produits Numériques

![DigitalFlow](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)

## 🎯 À Propos

**DigitalFlow** est une plateforme web moderne et complète permettant aux créateurs de publier, gérer et vendre leurs produits numériques (e-books, cours, templates, assets graphiques, etc.) en toute simplicité.

Construite avec les technologies les plus modernes, DigitalFlow offre une expérience utilisateur élégante et professionnelle, associée à une infrastructure sécurisée et scalable.

## ✨ Fonctionnalités Principales

### 🏠 Landing Page
- Design moderne et épuré avec gradient élégant
- Appel à l'action clair et visible
- Présentation des avantages de la plateforme
- Navigation intuitive

### 🛠️ Builder de Produit
- Formulaire complet de création de produit
- Upload sécurisé de fichiers (PDF, ZIP, MP4, etc.)
- Génération et upload de miniatures
- Éditeur de description riche
- Gestion des prix

### 📊 Tableau de Bord Créateur
- Vue d'ensemble des statistiques de ventes
- Suivi des revenus en temps réel
- Gestion complète des produits (édition, suppression)
- Historique des ventes

### 🛍️ Pages de Vente Publique
- Présentation détaillée de chaque produit
- Affichage de la miniature et de la description
- Bouton d'achat sécurisé
- Informations sur les inclusions

### 💳 Paiement Sécurisé
- Intégration Stripe pour les paiements
- Checkout sécurisé et fiable
- Gestion automatique des transactions
- Confirmation instantanée des paiements

### 📥 Téléchargements Sécurisés
- Génération de liens temporaires et sécurisés
- Accès exclusif aux produits achetés
- Stockage S3 pour les fichiers
- Expiration automatique des liens

### 📧 Notifications
- Emails de confirmation d'achat
- Lien de téléchargement inclus
- Notifications de ventes en temps réel

## 🛠️ Stack Technologique

### Frontend
- **React 19** - Framework UI moderne
- **TypeScript** - Typage statique
- **Tailwind CSS 4** - Styling utilitaire
- **Framer Motion** - Animations fluides
- **shadcn/ui** - Composants UI professionnels

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **tRPC** - RPC type-safe
- **Drizzle ORM** - ORM moderne

### Base de Données
- **MySQL** - Stockage des données
- **Drizzle Migrations** - Gestion du schéma

### Intégrations
- **Stripe** - Traitement des paiements
- **Amazon S3** - Stockage des fichiers
- **SendGrid/Mailgun** - Envoi d'emails
- **Manus OAuth** - Authentification

## 📋 Architecture de la Base de Données

```
users
├── id (PK)
├── openId (unique)
├── name
├── email
├── role (admin | user)
└── timestamps

products
├── id (PK)
├── userId (FK)
├── title
├── description
├── price
├── fileUrl
├── fileKey
├── thumbnailUrl
└── timestamps

orders
├── id (PK)
├── userId (FK)
├── productId (FK)
├── amount
├── stripeCheckoutSessionId
├── status (pending | completed)
└── timestamps

downloads
├── id (PK)
├── orderId (FK)
├── fileKey
├── expiresAt
└── timestamps
```

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- pnpm 10+
- MySQL 8+

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/djaixplata-web/test-github-cli.git
cd test-github-cli

# Installer les dépendances
pnpm install

# Configurer les variables d'environnement
cp .env.example .env

# Appliquer les migrations
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

### Configuration des Variables d'Environnement

```env
# Base de données
DATABASE_URL=mysql://user:password@localhost:3306/digitalflow

# Authentification
JWT_SECRET=your-secret-key
OAUTH_SERVER_URL=https://api.manus.im

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# AWS S3
AWS_REGION=us-east-1
AWS_S3_BUCKET=digital-flow-bucket
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...

# Email
SENDGRID_API_KEY=...
```

### Lancer le Serveur de Développement

```bash
# Mode développement
pnpm dev

# Mode production
pnpm build
pnpm start
```

Le serveur sera disponible à `http://localhost:3000`

## 📚 Documentation API

### Procédures tRPC Disponibles

#### Produits
```typescript
// Créer un produit
trpc.products.create.mutate({
  title: "Mon Produit",
  description: "Description",
  price: 2999,
  fileUrl: "s3://...",
  fileKey: "products/...",
  thumbnailUrl: "s3://...",
  thumbnailKey: "products/..."
})

// Lister mes produits
trpc.products.list.useQuery()

// Consulter un produit
trpc.products.get.useQuery({ id: 1 })

// Mettre à jour un produit
trpc.products.update.mutate({ id: 1, title: "Nouveau titre" })

// Supprimer un produit
trpc.products.delete.mutate({ id: 1 })
```

#### Paiements
```typescript
// Créer une session de paiement Stripe
trpc.orders.createCheckoutSession.mutate({ productId: 1 })
```

#### Téléchargements
```typescript
// Obtenir un lien de téléchargement sécurisé
trpc.downloads.getDownloadUrl.useQuery({ orderId: 1 })
```

## 🔐 Sécurité

- ✅ Authentification OAuth sécurisée
- ✅ Contrôles d'accès basés sur les rôles (RBAC)
- ✅ Chiffrement des données sensibles
- ✅ Validation des entrées côté serveur
- ✅ Protection CSRF
- ✅ Liens de téléchargement temporaires et sécurisés
- ✅ Stockage S3 avec contrôle d'accès

## 📊 Statistiques du Projet

| Métrique | Valeur |
|----------|--------|
| Lignes de Code | ~5,000+ |
| Composants React | 20+ |
| Procédures tRPC | 15+ |
| Tables BD | 4 |
| Endpoints API | 20+ |

## 🤝 Contribution

Les contributions sont bienvenues ! Pour contribuer :

1. Fork le dépôt
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 License

Ce projet est sous license MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Manus AI** - Plateforme de développement web intelligente

## 🙏 Remerciements

- React & TypeScript communities
- Stripe pour les paiements
- AWS S3 pour le stockage
- Tailwind CSS pour le styling

## 📞 Support

Pour toute question ou problème :
- 📧 Email: support@digitalflow.com
- 🐛 Issues: [GitHub Issues](https://github.com/djaixplata-web/test-github-cli/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/djaixplata-web/test-github-cli/discussions)

---

**Construire, Partager, Vendre - Simplement avec DigitalFlow** 🚀
