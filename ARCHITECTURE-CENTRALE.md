# Architecture centrale — GoPro

GoPro est l'un des sept outils fonctionnels de Mon Univers. Son slug central est `go-pro`. Il conserve sa vitrine, son identité et son domaine fonctionnel, mais toutes les données persistantes, les comptes, les autorisations, les connecteurs et les fichiers éventuels sont gérés par Mon Univers.

- Projet Supabase unique : `lsvfgknxxbhpsgptfxwt`.
- Registre central : `managed_apps` et `app_access`.
- Stockage unique : bucket privé `mon-univers`, préfixe `<user_id>/go-pro/...`.
- Données et paramètres : `app-records` et `app-preferences`.
- Connexion : session centrale émise par Mon Univers ; aucune création de compte locale.
- Services tiers : API/OAuth officiels et secrets côté serveur.
- Pas de stockage métier durable dans localStorage ou IndexedDB.

## État à vérifier

Le dépôt comporte une page principale, des scripts de thème et des scripts historiques. L'authentification, les appels réseau, les dépendances réellement chargées et les anciennes fonctions doivent être vérifiés avant retrait. Le fichier `ma-gestion.html` et les anciens scripts ne seront supprimés qu'après recherche de toutes leurs références.

## Performance et publication

Préserver une vitrine statique légère si possible. Charger uniquement les scripts nécessaires à la page, retirer les doublons confirmés et les dépendances externes inutiles après vérification. GitHub + Cloudflare uniquement ; aucun Vercel ni Netlify.
