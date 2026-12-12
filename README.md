# Site de Sandra Mondot

Landing page d'auteure : Next.js (App Router) + TypeScript, newsletter via Brevo, annonce automatique de chaque nouveau livre.

## Lancer en local
```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000
```

## Ajouter un livre (le seul geste à connaître)
1. Déposer la couverture dans `public/images/`.
2. Ajouter une entrée dans `content/books.json` (copier une entrée existante). Pour qu'un livre soit annoncé : `"statut": "publie"` et `"notifie": false`.
3. `git commit` + `git push` sur `main`.

Ce qui se passe ensuite, sans rien faire : Vercel redéploie le site, puis GitHub Actions (`.github/workflows/annonce-nouveau-livre.yml`) attend 3 minutes, envoie un e-mail à tous les abonnés via Brevo, et passe `notifie` à `true` pour ne jamais envoyer deux fois.
Un livre `en-preparation` s'affiche dans « À venir » sans envoyer d'e-mail. Le jour où vous le passez en `publie`, l'annonce part.

## Mise en ligne
1. **Brevo** (brevo.com) : créer une liste « Abonnés » (noter son numéro), une clé API, et valider l'adresse d'expédition. Optionnel mais recommandé : créer un modèle d'e-mail de confirmation (double opt-in) contenant le lien `{{ params.DOUBLEOPTIN }}`, noter son numéro.
2. **Vercel** (vercel.com) : importer ce dépôt GitHub. Variables d'environnement : `NEXT_PUBLIC_SITE_URL`, `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID` (optionnel). Puis rattacher le nom de domaine.
3. **GitHub** > Settings > Secrets and variables > Actions : `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_SENDER_EMAIL`, `SITE_URL`. Et Settings > Actions > General > Workflow permissions : « Read and write ».

## À compléter avant publication
`src/app/mentions-legales/page.tsx` : statut, adresse, SIRET (champs entre crochets).

## Structure
- `content/books.json` : tous les livres et séries (source unique du site et des e-mails)
- `src/app/page.tsx` : la page · `src/app/api/subscribe/route.ts` : inscription
- `scripts/notify-new-books.mjs` : envoi de l'annonce

## Tableau de bord /admin (gérer les livres sans toucher au code)
Adresse : `https://votre-site.fr/admin`. On se connecte avec son compte GitHub (celui qui a accès au dépôt) ; chaque enregistrement crée un commit sur `main`, donc le site se met à jour et l'annonce part toute seule.
Installation, une seule fois :
1. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App. *Homepage URL* : l'adresse du site. *Authorization callback URL* : `https://votre-site.fr/api/decap/callback`.
2. Générer un « Client secret ».
3. Dans Vercel, ajouter `GITHUB_REPO` (compte/nom-du-depot), `GITHUB_OAUTH_ID`, `GITHUB_OAUTH_SECRET`, puis redéployer.
Le tableau de bord ne fonctionne qu'en ligne (pas sur localhost).

## Extrait offert
Dans `/admin` > « Extrait offert » : déposer le PDF, cocher « Activer », enregistrer. Le formulaire propose alors l'extrait ; il est donné après confirmation de l'inscription (page `/merci`).
