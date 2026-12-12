export const dynamic = "force-dynamic";

// Configuration du tableau de bord /admin (Decap CMS), générée avec les variables du site.
export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  const repo = process.env.GITHUB_REPO || "COMPTE/Landing-Page-Auteure";

  const yaml = `backend:
  name: github
  repo: ${repo}
  branch: main
  base_url: ${origin}
  auth_endpoint: api/decap/auth
locale: fr
media_folder: public/images
public_folder: /images
collections:
  - name: contenu
    label: Contenu du site
    files:
      - name: livres
        label: Livres et séries
        file: content/books.json
        fields:
          - label: Séries
            name: series
            widget: list
            summary: "{{fields.titre}}"
            fields:
              - { label: Identifiant, name: id, widget: string, hint: "Sans espace ni accent, ex. ma-serie" }
              - { label: Titre, name: titre, widget: string }
              - { label: Accroche, name: accroche, widget: string }
          - label: Livres
            name: livres
            widget: list
            summary: "{{fields.titre}} {{fields.tome}}"
            fields:
              - { label: Identifiant, name: id, widget: string, hint: "Sans espace ni accent, ex. mon-nouveau-livre. Ne plus le changer ensuite." }
              - { label: Titre, name: titre, widget: string }
              - { label: Sous-titre, name: sousTitre, widget: string, required: false }
              - label: Série
                name: serie
                widget: select
                required: false
                hint: "Laisser vide pour un livre seul"
                options:
                  - { label: La conscience qui se découvre, value: conscience }
                  - { label: La liberté de rencontrer, value: liberte }
              - { label: Tome, name: tome, widget: string, required: false, hint: "Ex. Tome 3 · Titre du tome" }
              - label: Statut
                name: statut
                widget: select
                default: en-preparation
                hint: "Publié = affiché comme livre disponible ET annoncé par e-mail aux abonnés (une seule fois)"
                options:
                  - { label: Publié, value: publie }
                  - { label: En préparation, value: en-preparation }
              - { label: Résumé, name: description, widget: text }
              - { label: Couverture, name: image, widget: image, hint: "Format portrait, 800 px de large environ" }
              - { label: Lien d’achat, name: lienAchat, widget: string, required: false, hint: "Adresse complète, commençant par https://" }
              - { name: largeur, widget: hidden, required: false }
              - { name: hauteur, widget: hidden, required: false }
              - { name: notifie, widget: hidden, default: false, required: false }
      - name: reglages
        label: Extrait offert (newsletter)
        file: content/site.json
        fields:
          - label: Extrait
            name: extrait
            widget: object
            fields:
              - { label: Activer l’extrait offert, name: actif, widget: boolean, default: false }
              - { label: Titre affiché, name: titre, widget: string }
              - { label: Fichier PDF, name: fichier, widget: file, required: false, media_folder: /public/extrait, public_folder: /extrait }
`;
  return new Response(yaml, { headers: { "content-type": "text/yaml; charset=utf-8", "cache-control": "no-store" } });
}
