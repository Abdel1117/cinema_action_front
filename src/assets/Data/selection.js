// Page Sélection : les films finalistes de l'édition, présentés avec leur vidéo YouTube.
//
// Tant que la liste est vide, la page annonce que la sélection n'est pas encore connue, et le lien
// « Sélection » n'apparaît pas dans le menu. Les affiches vont dans public/selection/ et s'écrivent
// "/selection/fichier.jpg" : elles s'affichent avant que le visiteur autorise YouTube.
// Ce fichier est aussi lu par Node au build : il ne doit rien importer.

// Exemple :
// {
//     id: "titre-du-film",                 // unique, sert d'ancre : /selection#titre-du-film
//     title: "Titre du film",
//     director: "Prénom Nom",
//     duration: "2 min 28",
//     synopsis: "Une ou deux phrases.",
//     youtube: "53rv31Bc5HM",              // identifiant de la vidéo (après watch?v= dans l'adresse)
//     poster: "/selection/titre-du-film.jpg",
//     team: [
//         ["Coordination des combats", "Prénom Nom"],
//         ["Image", "Prénom Nom"],
//         ["Interprètes", "Prénom Nom, Prénom Nom"],
//     ],
//     award: null,                         // après le gala : "Prix de la meilleure chorégraphie"
// }
export const FILMS = []
