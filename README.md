# Campagne d'évaluation de fin d'année

Questionnaire de satisfaction client + panneau admin, prêt à déployer sur Vercel.

## Contenu

- `index.html` — le questionnaire (une question par écran)
- `admin.html` — panneau admin protégé par mot de passe, pour consulter/exporter les réponses
- `api/submit.js` — reçoit les réponses et les écrit en base
- `api/admin/*.js` — connexion admin + lecture des réponses
- `sql/schema.sql` — script SQL à exécuter une seule fois pour créer la table

## Mise en place (10 minutes, une seule fois)

### 1. Mettre le projet sur GitHub

```bash
cd campagne-evaluation
git init
git add .
git commit -m "Questionnaire + admin"
git branch -M main
git remote add origin https://github.com/<votre-compte>/<votre-repo>.git
git push -u origin main
```

### 2. Importer sur Vercel

1. Sur [vercel.com](https://vercel.com) → **Add New → Project** → sélectionnez le repo GitHub.
2. Laissez les réglages par défaut (Framework: "Other") → **Deploy**.

### 3. Ajouter une base de données Postgres

Dans le projet Vercel → onglet **Storage** → **Create Database** → **Postgres** → connectez-la à ce projet.
Vercel ajoute automatiquement les variables d'environnement nécessaires (`POSTGRES_URL`, etc.).

### 4. Créer la table

Toujours dans **Storage → votre base → Query** (éditeur SQL intégré), collez et exécutez le contenu de `sql/schema.sql`.

### 5. Configurer l'accès admin

Onglet **Settings → Environment Variables**, ajoutez :

| Nom | Valeur |
|---|---|
| `ADMIN_PASSWORD` | le mot de passe de votre choix pour accéder à `/admin.html` |
| `ADMIN_SECRET` | une chaîne aléatoire longue (ex. générée avec `openssl rand -hex 32`) |

### 6. Redéployer

Onglet **Deployments** → **⋯** sur le dernier déploiement → **Redeploy** (pour que les nouvelles variables soient prises en compte).

## Utilisation

- Questionnaire : `https://votre-projet.vercel.app/`
- Admin (tableau + export CSV) : `https://votre-projet.vercel.app/admin.html`

Vous pouvez envoyer le lien du questionnaire à plusieurs destinataires avec un identifiant caché, ex. `?client=maraz` — il est enregistré avec la réponse (colonne `client_id`) mais jamais affiché au répondant.

## Vérifier que ça marche

1. Remplissez le questionnaire jusqu'à l'écran "Merci".
2. Ouvrez `/admin.html`, connectez-vous, la réponse doit apparaître.
3. En cas d'erreur : Vercel → onglet **Logs** (ou **Functions**) du déploiement, pour voir le message renvoyé par `api/submit.js`.
