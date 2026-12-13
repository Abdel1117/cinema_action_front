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

Stack : React 18, Vite, React Router 6, Tailwind CSS 3. Pas encore de backend : tout ce qui suit fonctionne sur un hébergement statique.

## Configuration

Copier `.env.example` en `.env.local` (développement) ou `.env.production` (build) et compléter :

| Variable | Rôle |
| --- | --- |
| `VITE_API_URL` | URL de l'API du festival. Vide tant que le backend n'existe pas : le formulaire « Me prévenir » est alors simulé en développement et masqué en production. |
| `VITE_SITE_URL` | Adresse publique du site, sans `/` final. Nécessaire pour l'image d'aperçu sur les réseaux sociaux, les URL canoniques, `sitemap.xml` et le flux RSS des actualités. |

Ces valeurs sont publiques (elles finissent dans le JavaScript envoyé au navigateur) : n'y mettre aucun secret.

## Où modifier le contenu

| Fichier | Contenu |
| --- | --- |
| `src/assets/Data/festival.js` | Durée des films (en secondes), date d'ouverture des inscriptions, dates et lieu de l'édition (avec la position sur la carte), date, horaires et lieu de chaque temps fort, réseaux sociaux, liens du menu, mention « provisoire » |
| `src/assets/Data/programme.js` | Prix, jury et partenaires (page Programme). Liste vide = « à annoncer ». |
| `src/assets/Data/selection.js` | Films finalistes avec leur vidéo YouTube (page Sélection). Le lien « Sélection » apparaît dans le menu dès le premier film. |
| `src/assets/Data/rules.js` | Conditions du concours, spécifications techniques et règles du vérificateur de film |
| `src/assets/Data/kit.js` | Textes du kit du candidat (règlement, check-list, autorisations) et conditions des autorisations (durée, territoire, extraits). Les PDF sont produits au build. |
| `src/content/actualites/*.md` | Une actualité par fichier Markdown ; format décrit dans `scripts/content.js`. `draft: true` = visible en développement seulement. Le lien « Actualités » apparaît dans le menu dès la première annonce publiée. |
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
  content/       actualités en Markdown
scripts/
  vite-plugin-seo.js        une page HTML par route et par actualité, sitemap.xml, robots.txt, rss.xml
  vite-plugin-content.js    convertit les actualités Markdown en HTML au build
  vite-plugin-downloads.js  écrit /agenda/*.ics (« Ajouter à mon agenda ») et /kit/*.pdf (kit du candidat)
  vite-plugin-offline.js    écrit build/sw.js, le service worker du mode hors ligne (modèle : sw-template.js)
  pdf.js                    mise en page des PDF (pdfkit, polices du site)
```

## Fonctionnalités sans backend

- **Vérificateur de film** (`/participer#verifier`) : le navigateur lit la durée, la définition et le format du fichier choisi, sans rien envoyer. Le codec, la cadence et le son ne sont pas lisibles ainsi ; la check-list technique prend le relais.
- **Ajouter à mon agenda** : un fichier `.ics` pour l'ouverture des inscriptions, et pour le festival dès que `edition.start` est renseigné. Le lien disparaît une fois la date passée.
- **Kit du candidat** : cinq PDF régénérés à chaque build à partir des données (durée, dates, spécifications). Textes provisoires, à faire valider avant l'ouverture des inscriptions.
- **Actualités et flux RSS** (`/actualites`, `/rss.xml`).
- **Programme** (`/programme`) et **Sélection** (`/selection`), remplis depuis les fichiers de données. La carte OpenStreetMap ne se charge qu'au clic.
- **Recherche dans la FAQ**, sans accents ni majuscules ; la recherche reste dans l'adresse (`/faq?q=musique`).
- **Mode hors ligne** : en production, un service worker garde les pages, le code et les polices dès la première visite, puis les images et documents consultés. Un bandeau signale qu'on est hors connexion.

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

    # Service worker : toujours vérifier la dernière version.
    location = /sw.js {
        add_header Cache-Control "no-cache";
    }

    # Fichiers d'agenda : le bon type ouvre directement l'agenda sur iPhone.
    location /agenda/ {
        types { text/calendar ics; }
    }
}
```

Le mode hors ligne ne fonctionne qu'en HTTPS (ou sur `localhost`). Pour le retirer un jour, remplacer `build/sw.js` par un fichier qui se désinscrit (`self.registration.unregister()`) plutôt que de le supprimer : les navigateurs qui l'ont déjà installé le gardent sinon.

Le site doit être servi en HTTPS (par exemple avec Let's Encrypt et certbot), puisqu'il recueille des adresses e-mail et des mots de passe.
