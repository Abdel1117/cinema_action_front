// Kit du candidat : les documents PDF proposés sur la page Participer.
// Les PDF sont produits à chaque build (scripts/vite-plugin-downloads.js), à partir de ce fichier et des données
// du festival : la durée, les dates et les spécifications y sont donc toujours à jour.
//
// PROVISOIRE : textes rédigés comme base de travail. Le règlement et les autorisations doivent être relus
// et validés par l'association, idéalement avec un juriste, avant l'ouverture des inscriptions.
// Ce fichier est aussi lu par Node au build : ses imports gardent l'extension .js.

import { FESTIVAL, editionLabel } from './festival.js'
import { LEGAL, publisherAddress } from './legal.js'
import { RULES, SPECS } from './rules.js'
import { formatDate } from '../../utils/date.js'

// À valider : conditions reprises dans les autorisations de droit à l'image et de diffusion.
export const KIT_TERMS = {
    // Durée pendant laquelle l'association peut utiliser l'image et le film.
    rightsDuration: 'cinq ans',
    // Une diffusion sur internet est mondiale : le territoire doit le dire.
    territory: 'le monde entier',
    // Longueur maximale des extraits utilisés pour la promotion du festival.
    excerptLength: '30 secondes',
}

// Documents listés sur la page Participer, dans cet ordre. « file » est servi sous /kit/.
export const KIT = [
    {
        id: 'reglement',
        file: 'reglement-du-concours.pdf',
        title: 'Règlement du concours',
        summary: "Les conditions complètes : durée, thème, calendrier, envoi, sécurité, droits et prix.",
    },
    {
        id: 'checklist',
        file: 'check-list-technique.pdf',
        title: 'Check-list technique',
        summary: "Tout ce qu'il faut vérifier avant d'envoyer le film, à cocher au fil de la préparation.",
    },
    {
        id: 'parentale',
        file: 'autorisation-parentale.pdf',
        title: 'Autorisation parentale',
        summary: 'Pour les candidates et candidats mineurs, signée par un parent ou un représentant légal.',
    },
    {
        id: 'image',
        file: 'autorisation-droit-a-l-image.pdf',
        title: "Autorisation de droit à l'image",
        summary: "Une par personne qui apparaît à l'écran, devant ou derrière la caméra.",
    },
    {
        id: 'diffusion',
        file: 'autorisation-de-diffusion.pdf',
        title: 'Autorisation de diffusion',
        summary: "Signée par le ou la responsable du film : ce que le festival peut en montrer, et pour combien de temps.",
    },
]

export const kitHref = (doc) => `/kit/${doc.file}`

const PROVISIONAL_NOTE =
    "Document provisoire, en cours de validation par l'association. Seule la version officielle, publiée sur le site avant l'ouverture des inscriptions, fait foi."

function organiser() {
    const { name, form, postcode, city, rna } = LEGAL.publisher
    const seat = publisherAddress() || `${city} (${postcode})`
    return `l'association ${name}, ${form.charAt(0).toLowerCase()}${form.slice(1)}, dont le siège est à ${seat}${rna ? `, enregistrée sous le numéro ${rna}` : ''}`
}

const rule = (term) => RULES.find(([t]) => t === term)[1]

// « Libre, sous-titrée » → « libre, sous-titrée », mais « MP4 » reste « MP4 ».
const lower = (value) => (/^\p{Lu}\p{Ll}/u.test(value) ? value.charAt(0).toLowerCase() + value.slice(1) : value)

// Contenu de chaque document, en blocs que scripts/pdf.js met en page.
// site : adresse publique du site (VITE_SITE_URL), ou null.
export function kitDocument(id, { site } = {}) {
    const doc = KIT.find((d) => d.id === id)
    const url = (path) => (site ? `${site}${path}` : null)
    const opening = formatDate(FESTIVAL.registrationOpens)
    const blocks = {
        reglement: () => [
            { note: PROVISIONAL_NOTE },
            { h: 'Article 1 · Organisateur' },
            { p: `Le concours de courts métrages d'action du ${FESTIVAL.name} est organisé par ${organiser()}.` },
            { h: 'Article 2 · Objet' },
            {
                p: `Réaliser un court métrage d'action d'une durée maximale de ${FESTIVAL.filmDuration}, génériques compris, sur un thème imposé, identique pour tous les participants. Les arts martiaux sont au cœur du festival, mais toute forme d'action est la bienvenue : combat, cascade, poursuite.`,
            },
            { h: 'Article 3 · Participants' },
            {
                p: "Le concours est ouvert à toutes et à tous, jeunes espoirs comme talents confirmés, seuls ou en équipe. Pour une équipe, une seule personne crée le compte et devient le contact principal du film.",
            },
            {
                p: "Les mineurs participent avec l'accord écrit d'un parent ou d'un représentant légal, sur le modèle d'autorisation parentale du kit du candidat.",
            },
            { h: 'Article 4 · Calendrier' },
            {
                rows: [
                    ['Ouverture des inscriptions', `${opening}${FESTIVAL.provisional ? ' (provisoire)' : ''}`],
                    ["Date limite d'envoi", 'À annoncer'],
                    ['Festival', editionLabel()],
                ],
            },
            { p: "Le thème est dévoilé à l'ouverture des inscriptions et envoyé par e-mail aux personnes inscrites." },
            { h: 'Article 5 · Inscription et envoi du film' },
            {
                p: `L'inscription se fait en créant un compte sur le site du festival${site ? ` (${site})` : ''}. Le film est envoyé depuis l'espace personnel avant la date limite, puis complété par les informations sur l'œuvre, les sous-titres et l'équipe.`,
            },
            { p: rule('Un film') },
            { p: "Les modalités de participation, notamment financières, sont précisées à l'ouverture des inscriptions." },
            { h: 'Article 6 · Spécifications techniques' },
            ...SPECS.map((group) => ({ rows: group.rows, title: group.title })),
            { h: 'Article 7 · Sécurité' },
            {
                p: "Les scènes de combat et de cascade doivent être répétées et encadrées par une personne expérimentée. Les armes réelles sont interdites sur le tournage : seuls des accessoires factices sont admis.",
            },
            { h: 'Article 8 · Droits' },
            {
                p: "Les musiques, images et marques utilisées doivent être libres de droits ou autorisées par écrit. Les preuves de ces autorisations peuvent être demandées.",
            },
            {
                p: "Chaque personne qui apparaît à l'écran signe une autorisation de droit à l'image. Le ou la responsable du film signe une autorisation de diffusion au profit de l'association. Les modèles figurent dans le kit du candidat. Les participants conservent leurs droits d'auteur.",
            },
            { h: 'Article 9 · Sélection et prix' },
            {
                p: "Un jury examine les films reçus et désigne les finalistes, projetés en compétition lors de la soirée de gala qui clôt le festival. Une fois la participation validée, un e-mail indique la date de diffusion du film.",
            },
            {
                p: "Les prix récompensent les métiers de l'action : ceux qui la coordonnent, ceux qui la filment et ceux qui la font. Leur nombre, leur intitulé et leur dotation sont précisés dans la version officielle du règlement.",
            },
            { h: 'Article 10 · Données personnelles' },
            {
                p: `Les données recueillies lors de l'inscription servent à gérer la participation au concours. Leur usage, leur durée de conservation et les droits des participants sont détaillés dans la politique de confidentialité du site${url('/confidentialite') ? ` : ${url('/confidentialite')}` : ''}.`,
            },
            { h: 'Article 11 · Acceptation' },
            { p: 'La participation au concours vaut acceptation du présent règlement.' },
        ],

        checklist: () => [
            { note: PROVISIONAL_NOTE },
            {
                p: `Cochez chaque point avant d'envoyer votre film.${url('/participer') ? ` Le vérificateur de film du site contrôle la durée, la définition et le format sans envoyer votre fichier : ${url('/participer#verifier')}.` : ''}`,
            },
            {
                checks: [
                    `Durée : ${FESTIVAL.filmDuration} maximum, génériques compris`,
                    'Le thème imposé est respecté',
                    'Le film a été réalisé spécialement pour le concours',
                ],
                title: 'Le film',
            },
            ...SPECS.map((group) => ({ checks: group.rows.map(([term, value]) => `${term} : ${lower(value)}`), title: group.title })),
            {
                checks: [
                    'Autorisation parentale signée, si vous êtes mineur',
                    "Autorisation de droit à l'image signée par chaque personne qui apparaît à l'écran",
                    'Autorisation de diffusion signée par le ou la responsable du film',
                    'Preuves des droits pour la musique, les images et les marques utilisées',
                ],
                title: 'Autorisations',
            },
            {
                checks: [
                    'Combats et cascades répétés et encadrés par une personne expérimentée',
                    'Aucune arme réelle sur le tournage : accessoires factices uniquement',
                ],
                title: 'Sécurité',
            },
        ],

        parentale: () => [
            { note: PROVISIONAL_NOTE },
            { p: "À remplir et signer par un parent ou un représentant légal, puis à joindre lors de l'envoi du film." },
            { fields: [{ label: 'Je soussigné(e)' }, { label: 'Demeurant', lines: 2 }, { label: 'Téléphone' }, { label: 'Adresse e-mail' }] },
            { choice: { label: 'Agissant en qualité de', options: ['parent', 'représentant légal'] } },
            { fields: [{ label: "De l'enfant (nom et prénom)" }, { label: 'Né(e) le' }] },
            {
                p: `l'autorise à participer au concours de courts métrages d'action organisé par l'association ${FESTIVAL.name}, et à créer à cette fin un compte sur le site du festival.`,
            },
            {
                p: "Je déclare avoir pris connaissance du règlement du concours et l'accepter au nom de l'enfant. J'autorise l'association à utiliser les données de l'enfant pour gérer sa participation, dans les conditions de sa politique de confidentialité.",
            },
            { p: "Si l'enfant apparaît à l'écran, une autorisation de droit à l'image est également à signer." },
            { signature: 'Signature du parent ou du représentant légal' },
        ],

        image: () => [
            { note: PROVISIONAL_NOTE },
            {
                p: "Une autorisation par personne qui apparaît à l'écran. Pour une personne mineure, elle est remplie et signée par un parent ou un représentant légal.",
            },
            {
                fields: [
                    { label: 'Je soussigné(e)' },
                    { label: 'Demeurant', lines: 2 },
                    { label: 'Pour une personne mineure, nom de son représentant' },
                    { label: 'Titre du film' },
                    { label: 'Réalisé par' },
                ],
            },
            {
                p: `autorise l'équipe du film et l'association ${FESTIVAL.name}, à titre gracieux, à fixer, reproduire et diffuser mon image et ma voix telles qu'elles apparaissent dans ce film et dans ses photographies de tournage, pour :`,
            },
            {
                list: [
                    'la participation du film au concours et sa projection lors du festival ;',
                    'la présentation du film sur le site et les réseaux sociaux du festival ;',
                    `des extraits de ${KIT_TERMS.excerptLength} maximum et des photogrammes utilisés pour la promotion du festival.`,
                ],
            },
            {
                p: `Cette autorisation vaut pour ${KIT_TERMS.territory}, pour une durée de ${KIT_TERMS.rightsDuration} à compter de sa signature. Mon image ne sera pas utilisée d'une manière qui porte atteinte à ma dignité ou à ma réputation.`,
            },
            { signature: 'Signature (du représentant légal pour une personne mineure)' },
        ],

        diffusion: () => [
            { note: PROVISIONAL_NOTE },
            {
                fields: [
                    { label: 'Je soussigné(e)' },
                    { label: 'Demeurant', lines: 2 },
                    { label: 'Adresse e-mail' },
                    { label: 'Titre du film' },
                    { label: 'Durée' },
                ],
            },
            {
                p: `déclare être l'auteur ou l'autrice du film, ou agir au nom de l'ensemble de ses auteurs, et autorise l'association ${FESTIVAL.name}, à titre gracieux et non exclusif :`,
            },
            {
                list: [
                    'à le projeter en public lors du festival et de sa soirée de gala ;',
                    'à le présenter au jury dans le cadre du concours ;',
                    `à en diffuser des extraits de ${KIT_TERMS.excerptLength} maximum et des photogrammes pour la promotion du festival, sur tout support.`,
                ],
            },
            {
                choice: {
                    label: 'Mise en ligne du film en entier sur le site et les chaînes du festival',
                    options: ["j'accepte", 'je refuse'],
                },
            },
            {
                p: `Ces autorisations valent pour ${KIT_TERMS.territory}, pour une durée de ${KIT_TERMS.rightsDuration}. Je conserve tous mes droits sur le film et reste libre de le diffuser ailleurs. Le nom des auteurs et de l'équipe est cité à chaque diffusion.`,
            },
            {
                p: "Je garantis que la musique, les images et les marques utilisées sont libres de droits ou autorisées par écrit, et que chaque personne qui apparaît à l'écran a signé une autorisation de droit à l'image.",
            },
            { signature: 'Signature' },
        ],
    }
    return { ...doc, subtitle: subtitle(id), blocks: blocks[id]() }
}

function subtitle(id) {
    return {
        reglement: `Concours de courts métrages d'action · ${editionLabel()}`,
        checklist: "À vérifier avant d'envoyer votre film",
        parentale: 'Pour les candidates et candidats mineurs',
        image: "Pour chaque personne qui apparaît à l'écran",
        diffusion: 'Signée par le ou la responsable du film',
    }[id]
}
