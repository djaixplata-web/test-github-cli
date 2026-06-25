# Project TODO - DigitalFlow

- [x] **Architecture et Planification**
  - [x] Définir le schéma de base de données pour les utilisateurs, produits, commandes, et téléchargements.
  - [x] Mettre à jour `drizzle/schema.ts` avec les nouvelles tables.
  - [x] Générer les migrations SQL via `pnpm drizzle-kit generate`.
  - [x] Appliquer les migrations SQL via `webdev_execute_sql`.

- [x] **Frontend - Pages et Composants**
  - [x] **Landing Page :**
    - [x] Conception et implémentation d'une landing page moderne.
    - [x] Intégration d'un appel à l'action clair pour la création de produits.
  - [x] **Builder de Produit Numérique :**
    - [x] Création du formulaire de création de produit (titre, description, prix).
    - [x] Intégration d'un éditeur de texte enrichi pour la description.
    - [x] Implémentation de la fonctionnalité d'upload de fichier (PDF, ZIP, MP4, etc.).
    - [x] Implémentation de la génération/upload de miniature (thumbnail).
  - [x] **Page de Vente Publique par Produit :**
    - [x] Conception de la page de détail produit.
    - [x] Affichage de la description, du prix et de la miniature.
    - [x] Intégration d'un bouton d'achat visible.
  - [x] **Tableau de Bord Créateur :**
    - [x] Affichage de la liste des produits créés.
    - [x] Fonctionnalités d'édition et de suppression pour chaque produit.
    - [x] Affichage des statistiques de ventes et de revenus.

- [x] **Backend - API et Logique Métier**
  - [x] **Authentification :**
    - [x] Mise en place du système d'authentification utilisateur.
    - [x] Gestion de l'accès aux produits achetés et au tableau de bord.
  - [x] **Gestion des Produits :**
    - [x] Procédures tRPC pour la création, lecture, mise à jour et suppression des produits.
    - [x] Procédures tRPC pour l'upload de fichiers et de miniatures vers S3.
  - [x] **Gestion des Commandes et Paiements :**
    - [x] Procédures tRPC pour la création de commandes.
    - [x] Intégration de Stripe pour le traitement des paiements.
    - [x] Gestion des webhooks Stripe pour la confirmation des transactions.
  - [x] **Gestion des Téléchargements :**
    - [x] Génération automatique de liens de téléchargement temporaires et sécurisés après achat.
    - [x] Procédures tRPC pour la récupération sécurisée des fichiers.

- [x] **Intégrations Externes**
  - [x] **Stripe :**
    - [x] Configuration de l'intégration Stripe (clés API, webhooks).
  - [ ] **Amazon S3 :**
    - [ ] Configuration de S3 pour le stockage des fichiers produits et miniatures.
    - [ ] Utilisation de `manus-upload-file --webdev` pour les assets statiques.
  - [ ] **Emailing :**
    - [ ] Envoi automatique d'emails de confirmation d'achat avec lien de téléchargement.

- [ ] **Tests et Déploiement**
  - [ ] Tests unitaires et d'intégration pour les fonctionnalités clés.
  - [ ] Vérification de l'ensemble du flux utilisateur (création, achat, téléchargement).
  - [ ] Création du checkpoint final avant livraison.
