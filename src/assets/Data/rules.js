// Conditions du concours et spécifications techniques : affichées sur la page Participer, reprises dans le
// règlement et la check-list technique en PDF (kit du candidat), et utilisées par le vérificateur de film.
// PROVISOIRE : base de travail, à valider dans le règlement officiel.
// Ce fichier est aussi lu par Node au build : ses imports gardent l'extension .js.

import { FESTIVAL } from './festival.js'

export const RULES = [
    ['Durée', `${FESTIVAL.filmDuration} maximum, génériques compris. Un film plus long n'est pas retenu.`],
    ['Thème', "Imposé et identique pour tous. Il est dévoilé à l'ouverture des inscriptions."],
    ['Pour qui', "Ouvert à toutes et à tous, jeunes espoirs et talents confirmés. Les mineurs participent avec l'accord d'un représentant légal."],
    ['En équipe', 'Seul ou en collectif. Une personne crée le compte et reste le contact principal du film.'],
    ['Un film', 'Un seul film par personne inscrite, réalisé spécialement pour le concours.'],
    ['Sécurité', 'Combats et cascades répétés et encadrés par une personne expérimentée. Armes réelles interdites sur le tournage.'],
    ['Droits', 'Musiques, images et marques utilisées doivent être libres de droits ou autorisées par écrit.'],
]

export const SPECS = [
    {
        title: 'Vidéo',
        rows: [
            ['Fichier', 'MP4 ou MOV'],
            ['Codec', 'H.264 ou Apple ProRes 422'],
            ['Définition', '1920 × 1080 minimum, 4K accepté'],
            ['Cadence', '24, 25 ou 30 images/s, constante'],
            ['Format', '16:9, ou 2,39:1 avec bandes noires'],
        ],
    },
    {
        title: 'Son',
        rows: [
            ['Canaux', 'Stéréo 2.0'],
            ['Échantillonnage', '48 kHz, 24 bits'],
            ['Niveau', '-23 LUFS intégrés (EBU R128)'],
            ['Crête', '-1 dBTP maximum'],
            ['Langue', 'Libre, sous-titrée en français'],
        ],
    },
    {
        title: 'Sous-titres',
        rows: [
            ['Fichier', '.srt séparé, non incrusté'],
            ['Langues', 'Français obligatoire, anglais conseillé'],
            ['Encodage', 'UTF-8'],
            ['Lignes', '2 lignes maximum'],
            ['Longueur', '42 caractères par ligne maximum'],
        ],
    },
]

// Ce que le vérificateur de film contrôle dans le navigateur. À garder en accord avec SPECS ci-dessus.
export const FILE_CHECK = {
    maxSeconds: FESTIVAL.filmSeconds,
    // Marge pour l'arrondi des conteneurs vidéo : un film de 2:30 peut annoncer 150,02 s.
    toleranceSeconds: 0.5,
    extensions: ['mp4', 'mov'],
    minWidth: 1920,
    minHeight: 1080,
    // 16:9 ; un film en 2,39:1 est livré en 16:9 avec des bandes noires.
    aspect: 16 / 9,
}
