// Titre et description de chaque page : utilisés dans l'onglet du navigateur (App.jsx)
// et, au build, pour l'aperçu sur les réseaux sociaux et le sitemap (scripts/vite-plugin-seo.js).
// Ajouter ici toute nouvelle route publique.

export const SITE = {
    name: "Ciné Action Festival",
    image: {
        src: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ciné Action Festival, le festival du court métrage d'action",
    },
};

export const PAGES = {
    "/": {
        title: "Ciné Action Festival · Courts métrages d'action",
        description:
            "Le festival du court métrage d'action, arts martiaux au cœur : un concours ouvert à toutes et à tous, et une semaine de rencontres, d'exposition et de démonstrations.",
    },
    "/about": {
        title: "Le festival · Ciné Action Festival",
        description:
            "Une semaine consacrée au cinéma d'action : forum des métiers de l'ombre, exposition, journée de démonstrations et soirée de gala avec les films finalistes.",
    },
    "/programme": {
        title: "Programme · Ciné Action Festival",
        description:
            "La semaine du festival jour par jour, les prix, le jury, les partenaires et l'accès au lieu de la prochaine édition.",
    },
    "/selection": {
        title: "Sélection · Ciné Action Festival",
        description: "Les courts métrages d'action finalistes, projetés en compétition lors de la soirée de gala.",
    },
    "/actualites": {
        title: "Actualités · Ciné Action Festival",
        description: "Les annonces du Ciné Action Festival : dates, thème du concours, sélection et programme.",
    },
    "/participer": {
        title: "Participer · Ciné Action Festival",
        description:
            "Les conditions du concours de courts métrages d'action : durée, thème, formats techniques, kit du candidat en PDF et vérificateur de film.",
    },
    "/galerie": {
        title: "Galerie · Ciné Action Festival",
        description:
            "L'action en images : combats, arts martiaux, cascades, pyrotechnie et armes, en plans tirés du showreel de Serge Crozon.",
    },
    "/faq": {
        title: "Questions fréquentes · Ciné Action Festival",
        description: "Les réponses aux questions sur le concours, le film, l'inscription et le festival.",
    },
    "/inscription": {
        title: "Inscription · Ciné Action Festival",
        description: "Créez votre compte pour participer au concours de courts métrages d'action du Ciné Action Festival.",
    },
    "/connexion": {
        title: "Connexion · Ciné Action Festival",
        description: "Accédez à votre espace personnel pour envoyer votre film et suivre votre participation.",
    },
    "/contact": {
        title: "Contact · Ciné Action Festival",
        description: "Contacter l'association Ciné Action Festival et suivre le festival sur les réseaux sociaux.",
    },
    "/mentions-legales": {
        title: "Mentions légales · Ciné Action Festival",
        description: "L'éditeur, l'hébergeur et les conditions d'utilisation du contenu du site du Ciné Action Festival.",
    },
    "/confidentialite": {
        title: "Politique de confidentialité · Ciné Action Festival",
        description:
            "Les données personnelles recueillies par le Ciné Action Festival, leur usage, leur durée de conservation et vos droits.",
    },
    "/mot-de-passe-oublie": {
        title: "Mot de passe oublié · Ciné Action Festival",
        description: "Réinitialiser le mot de passe de votre espace personnel.",
        noindex: true,
        sitemap: false,
    },
};

export const NOT_FOUND_TITLE = "Page introuvable · Ciné Action Festival";

// Flux RSS des actualités, écrit au build.
export const RSS = { path: "/rss.xml", title: "Actualités · Ciné Action Festival" };

// Titre et description d'une annonce (src/content/actualites/*.md).
export function articlePage(article) {
    return {
        title: `${article.title} · ${SITE.name}`,
        description: article.description,
        image: article.image && { src: article.image, alt: article.imageAlt },
        type: "article",
        published: article.date,
    };
}
