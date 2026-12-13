// Faits du festival utilisés sur tout le site, et au build (calendriers .ics, PDF du kit du candidat).
// PROVISOIRE : les valeurs marquées « à confirmer » doivent être validées par l'organisation.
// Ce fichier est aussi lu par Node au build : ses imports gardent l'extension .js.

import { formatDuration, formatRange } from '../../utils/date.js'

// À confirmer : durée maximale des films, en secondes (la page À propos dit 2 min 30, l'ancienne liste
// d'étapes disait 2 min 20). Le texte du site, le règlement et le vérificateur de film en découlent.
const FILM_SECONDS = 150

export const FESTIVAL = {
    name: "Ciné Action Festival",
    // Affiche les mentions « provisoire » sur le site. Passer à false une fois le règlement et les dates validés.
    provisional: true,
    filmSeconds: FILM_SECONDS,
    // « 2 min 30 »
    filmDuration: formatDuration(FILM_SECONDS),
    // À confirmer : date d'ouverture des inscriptions (le compte à rebours et le fichier .ics s'y réfèrent).
    registrationOpens: "2027-02-01T10:00:00+01:00",
    edition: {
        // À confirmer : premier et dernier jour de l'édition (AAAA-MM-JJ). null = « à annoncer ».
        start: null,
        end: null,
        // À confirmer : lieu de l'édition. null = « à annoncer ». Forme attendue :
        // {
        //     name: "Nom de la salle",
        //     address: "Numéro et rue",
        //     postcode: "91160",
        //     city: "Longjumeau",
        //     lat: 48.6942, lon: 2.2946,          // position du lieu sur la carte (clic droit sur openstreetmap.org)
        //     transport: ["RER C, gare de …", "Bus …"],
        //     accessibility: "Salle accessible en fauteuil roulant.",
        // }
        venue: null,
    },
    // À confirmer : liens des réseaux sociaux (null = « bientôt », affiché sans lien).
    social: [
        { id: "instagram", label: "Instagram", href: null },
        { id: "youtube", label: "YouTube", href: null },
        { id: "facebook", label: "Facebook", href: null },
        { id: "x", label: "X (Twitter)", href: null },
    ],
};

// « Du 10 au 16 mai 2027 · Salle … », ou « Dates et lieu à annoncer » tant que l'édition n'est pas fixée.
export function editionDates() {
    const { start, end } = FESTIVAL.edition;
    if (!start) return null;
    const label = formatRange(start, end);
    return label.charAt(0).toUpperCase() + label.slice(1);
}

export function editionLabel() {
    const dates = editionDates();
    const { venue } = FESTIVAL.edition;
    const place = venue && [venue.name, venue.city].filter(Boolean).join(", ");
    if (dates && place) return `${dates} · ${place}`;
    if (dates) return `${dates} · lieu à annoncer`;
    if (place) return `Dates à annoncer · ${place}`;
    return "Dates et lieu à annoncer";
}

// Liens du menu. « hideWhenEmpty » : le lien n'apparaît qu'une fois la page remplie
// (première actualité publiée, sélection annoncée). Voir src/navigation.js.
export const NAV_LINKS = [
    { to: "/about", label: "Le festival" },
    { to: "/programme", label: "Programme" },
    { to: "/selection", label: "Sélection", hideWhenEmpty: true },
    { to: "/participer", label: "Participer" },
    { to: "/actualites", label: "Actualités", hideWhenEmpty: true },
    { to: "/galerie", label: "Galerie" },
    { to: "/faq", label: "FAQ" },
    { to: "/contact", label: "Contact" },
];

// Les quatre pôles de la semaine (texte réel de la page À propos, reformulé).
// À compléter pour la page Programme, null = « à annoncer » :
//   date  : un jour, "2027-05-10", ou plusieurs, ["2027-05-10", "2027-05-12"]
//   hours : horaires en clair, "10 h – 18 h"
//   place : salle ou lieu, si différent du lieu de l'édition
export const STRANDS = [
    {
        id: "forum",
        title: "Forum",
        lead: "Les métiers de l'ombre",
        text: "Rencontres avec celles et ceux qui fabriquent l'action sans apparaître à l'écran : coordinateurs, cascadeurs, régleurs, techniciens.",
        date: null,
        hours: null,
        place: null,
    },
    {
        id: "exposition",
        title: "Exposition",
        lead: "Une cinématographie du monde",
        text: "Une exposition consacrée à l'une des nombreuses industries cinématographiques du monde et à sa manière de filmer l'action.",
        date: null,
        hours: null,
        place: null,
    },
    {
        id: "demonstrations",
        title: "Démonstrations",
        lead: "Une journée d'initiation",
        text: "Une journée pour voir comment se construit une scène d'action, puis s'y essayer, encadré par des professionnels.",
        date: null,
        hours: null,
        place: null,
    },
    {
        id: "gala",
        title: "Gala",
        lead: "La soirée de clôture",
        text: "Projection des courts métrages finalistes en compétition et remise des prix.",
        date: null,
        hours: null,
        place: null,
    },
];

// Les cinq étapes du concours (texte réel de la page À propos).
export const STEPS = [
    {
        title: "Inspiration",
        text: "Trouvez la bonne idée et les talents pour vous accompagner dans cette aventure.",
    },
    {
        title: "Inscription",
        text: "Créez un compte sur le site en quelques secondes pour recevoir toutes les informations sur le festival.",
    },
    {
        title: "Réalisation",
        text: "Préparez votre projet, organisez votre tournage et finalisez votre film, en respectant la durée et le thème imposé.",
    },
    {
        title: "Participation",
        text: "Envoyez votre film depuis votre espace personnel avant la date limite, puis complétez les informations sur l'œuvre, les sous-titres et l'équipe.",
    },
    {
        title: "Confirmation",
        text: "Une fois votre participation validée, vous recevez un e-mail avec la date de diffusion. Ensuite, c'est à vous de jouer.",
    },
];

// Les trois métiers récompensés (texte réel : « ceux qui les coordonnent, ceux qui les filment et ceux qui les font »).
export const CRAFTS = [
    {
        verb: "Coordonner",
        who: "Chorégraphes de combat et coordinateurs de cascades",
        text: "Ceux qui conçoivent l'action, règlent chaque enchaînement et garantissent la sécurité de toute l'équipe.",
    },
    {
        verb: "Filmer",
        who: "Réalisateurs, chefs opérateurs et cadreurs",
        text: "Ceux qui trouvent l'axe, le rythme et le montage qui rendent un coup lisible et une chute spectaculaire.",
    },
    {
        verb: "Faire",
        who: "Cascadeurs, combattants et comédiens",
        text: "Ceux qui exécutent l'action devant la caméra, prise après prise.",
    },
];
