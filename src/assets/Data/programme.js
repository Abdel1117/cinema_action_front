// Page Programme : prix, jury et partenaires de la prochaine édition.
// Le programme de la semaine (dates, horaires) est dans festival.js (STRANDS), le lieu dans festival.js (edition.venue).
//
// Tant qu'une liste est vide, la page affiche « à annoncer ». N'ajouter que des informations confirmées
// par l'organisation. Les images (portraits, logos) vont dans public/programme/ et s'écrivent "/programme/fichier.jpg".
// Ce fichier est aussi lu par Node au build : il ne doit rien importer d'autre que des fichiers .js de données.

// Prix décernés. Tant que la liste est vide, la page présente les trois métiers récompensés (CRAFTS).
// Exemple : { name: "Prix de la meilleure chorégraphie", text: "Récompense …", reward: "500 €" }
export const PRIZES = []

// Membres du jury.
// Exemple : { name: "Prénom Nom", role: "Coordinateur de cascades", bio: "Deux phrases au plus.", photo: "/programme/prenom-nom.jpg" }
export const JURY = []

// Partenaires de l'édition.
// Exemple : { name: "Nom du partenaire", href: "https://…", logo: "/programme/logo-partenaire.svg" }
export const PARTNERS = []
