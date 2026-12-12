# Ciné Action Festival · site web

Le site du Ciné Action Festival, festival du court métrage d'action, arts martiaux au cœur. Il présente le festival, publie l'appel à films du concours et doit, à terme, recevoir les inscriptions et les films des candidats.

Éditeur : l'association Ciné Action Festival (loi 1901), Longjumeau. Hébergement : VPS OVH.

## Démarrer

Node.js 20.19 ou plus récent.

```sh
npm install
npm start          # serveur de développement sur http://localhost:3000
npm run build      # version de production dans build/
npm run preview    # sert build/ en local (sans les balises de partage par page, appliquées par nginx)
npm run lint       # ESLint
```

Stack : React 18, Vite, React Router 6, Tailwind CSS 3. Pas encore de backend.

## Configuration

Copier `.env.example` en `.env.local` (développement) ou `.env.production` (build) et compléter :

| Variable | Rôle |
| --- | --- |
| `VITE_API_URL` | URL de l'API du festival. Vide tant que le backend n'existe pas : le formulaire « Me prévenir » est alors simulé en développement et masqué en production. |
| `VITE_SITE_URL` | Adresse publique du site, sans `/` final. Nécessaire pour l'image d'aperçu sur les réseaux sociaux, les URL canoniques et `sitemap.xml`. |

Ces valeurs sont publiques (elles finissent dans le JavaScript envoyé au navigateur) : n'y mettre aucun secret.

## Où modifier le contenu

| Fichier | Contenu |
| --- | --- |
| `src/assets/Data/festival.js` | Durée des films, date d'ouverture des inscriptions, dates et lieu de l'édition, réseaux sociaux, mention « provisoire » |
| `src/assets/Data/legal.js` | Informations légales (siège, RNA, contacts, direction de la publication). Une valeur `null` s'affiche « à compléter ». |
| `src/assets/Data/QuestionList.js` | Questions de la FAQ |
| `src/assets/Data/gallery.js` | Images de la galerie (fichiers dans `src/assets/gallery/`), leur thème, leur titre et leur texte alternatif |
| `src/seo.js` | Titre et description de chaque page. Toute nouvelle route publique doit y être ajoutée. |
| `public/og-image.jpg` | Image d'aperçu sur les réseaux sociaux (1200 × 630) |

Le système visuel est décrit dans `DESIGN.md`, le produit et ses publics dans `PRODUCT.md`.

## Structure

```
src/
  Page/          une page par dossier (Accueil, Participer, Faq, Contact, Legal…)
  Components/    éléments partagés (Header, Footer, Heros, formulaires, cookies…)
  services/      appels à l'API
  utils/         fonctions utilitaires
  assets/        données, images, vidéos
scripts/
  vite-plugin-seo.js   génère au build une page HTML par route, sitemap.xml et robots.txt
```

## Déploiement sur le VPS

`npm run build` produit `build/`, avec un `index.html` par route (`build/participer/index.html`…) pour que les réseaux sociaux, qui n'exécutent pas le JavaScript, affichent le bon titre. Le serveur doit servir ce fichier avant de se rabattre sur `/index.html`. Exemple nginx :

```nginx
server {
    server_name exemple.fr;
    root /var/www/cine-action-festival/build;

    location / {
        try_files $uri $uri/index.html /index.html;
    }

    # Fichiers versionnés par Vite : cache long.
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Le site doit être servi en HTTPS (par exemple avec Let's Encrypt et certbot), puisqu'il recueille des adresses e-mail et des mots de passe.
