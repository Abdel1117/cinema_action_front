// Galerie : photogrammes extraits du showreel de Serge Crozon (src/assets/video/Serge_Crozon_presentation.mp4).
//
// Pour ajouter une image : déposer le fichier dans src/assets/gallery/, puis ajouter une ligne à GALLERY avec
// son nom de fichier (sans .jpg) en id, un thème de GALLERY_THEMES, un titre court et un texte alternatif
// qui décrit ce qu'on voit. L'ordre de la liste est l'ordre d'affichage.

const files = import.meta.glob('../gallery/*.jpg', { eager: true, import: 'default' })

export const GALLERY_CREDIT = 'Extraits du showreel de Serge Crozon'

export const GALLERY_THEMES = [
    { id: 'combat', label: 'Combat' },
    { id: 'arts-martiaux', label: 'Arts martiaux' },
    { id: 'cascades', label: 'Cascades' },
    { id: 'pyrotechnie', label: 'Pyrotechnie' },
    { id: 'armes', label: 'Armes' },
]

const ITEMS = [
    ['reel-020', 'armes', 'Tir dans la pénombre', "Une arme fait feu face à un combattant masqué, dans un couloir sombre."],
    ['reel-021', 'cascades', 'Saut dans le tunnel', "Un homme bondit en l'air dans un tunnel éclairé de lampes."],
    ['reel-025', 'combat', 'Combat sur les voies', 'Un homme, de dos, se bat sur des rails, dans un tunnel.'],
    ['reel-027', 'combat', 'Coup de poing', 'Un poing frappe un homme au crâne rasé, dans la pénombre.'],
    ['reel-029', 'cascades', "Glissade sur l'escalator", "Vue subjective : deux pieds glissent sur la rampe d'un escalator."],
    ['reel-031', 'cascades', "Plongeon par-dessus l'escalator", "Un homme plonge en l'air au-dessus d'un escalator bondé."],
    ['reel-032', 'cascades', 'Chute dans la foule', "Des passagers s'agrippent à l'escalator pendant qu'un homme tombe parmi eux."],
    ['reel-036', 'cascades', 'Suspendu au pont', "Un homme s'accroche à la rambarde d'un pont, la nuit."],
    ['reel-039', 'pyrotechnie', "Dans le souffle de l'explosion", "Un homme est pris dans le souffle d'une explosion, en plein désert."],
    ['reel-041', 'pyrotechnie', 'Explosion', 'Une boule de feu et des débris jaillissent du sable.'],
    ['reel-042', 'cascades', 'Éjecté du bateau', "Un homme est projeté à l'arrière d'un bateau lancé dans les embruns."],
    ['reel-043', 'armes', 'Embuscade', "Un soldat avance, fusil en joue, le long d'un mur de terre."],
    ['reel-046', 'armes', 'En joue', "Gros plan sur un homme qui vise au pistolet."],
    ['reel-047', 'armes', 'À couvert', 'Un homme allongé dans le sable vise au pistolet un soldat posté sur un mur.'],
    ['reel-061', 'pyrotechnie', 'Façade soufflée', "Des débris jaillissent d'une façade qui explose."],
    ['reel-065', 'pyrotechnie', 'Impacts', "Des impacts de balles étincellent sur la façade d'une maison."],
    ['reel-067', 'pyrotechnie', 'Étincelles', "Des étincelles jaillissent d'un échafaudage, un soldat au béret rouge à son pied."],
    ['reel-070', 'armes', 'Tir à la fenêtre', 'Un homme tire au pistolet devant une fenêtre, dans la poussière.'],
    ['reel-071', 'armes', 'Riposte', "Un homme assis riposte au pistolet sous une gerbe d'étincelles."],
    ['reel-079', 'combat', 'Parade dans le tunnel', 'Un homme bloque un coup à deux mains, dans un tunnel.'],
    ['reel-089', 'cascades', 'Au sol', "Deux hommes à terre, vus d'en haut."],
    ['reel-100', 'armes', 'Débarquement', "Des soldats armés sortent d'un hélicoptère posé sur une piste."],
    ['reel-107', 'arts-martiaux', 'Au sac de frappe', 'Un boxeur torse nu frappe un sac devant un homme en costume clair.'],
    ['reel-110', 'combat', 'Face-à-face', "Deux combattants se font face dans une salle d'entraînement."],
    ['reel-115', 'arts-martiaux', 'Sur le tatami', 'Un combattant en survêtement, bras ouverts, sur un tatami vert.'],
    ['reel-117', 'arts-martiaux', 'Coup de pied', 'Un combattant porte un coup de pied à son partenaire, sur un tatami.'],
    ['reel-118', 'arts-martiaux', 'Coup de pied sauté', "Un combattant, en l'air, lance un coup de pied sur un tatami."],
    ['reel-119', 'arts-martiaux', 'Esquive', 'Un combattant pivote pour esquiver, sur un tatami.'],
    ['reel-120', 'arts-martiaux', 'Projection', 'Un combattant en fait basculer un autre par-dessus lui, sur un tatami.'],
    ['reel-127', 'combat', 'Clé de bras', "Une femme en capuche saisit le bras d'un homme à la chemise dorée, dans un gymnase."],
    ['reel-129', 'combat', 'Deux combats à la fois', 'Un homme à la chemise dorée avance pendant que deux combattants luttent derrière lui.'],
    ['reel-132', 'combat', 'En garde', 'Un homme à la chemise dorée en garde face à son adversaire, dans un gymnase.'],
    ['reel-133', 'cascades', 'Chute', 'Un homme frappé tombe au sol, sur un terrain de basket.'],
    ['reel-137', 'combat', 'Échange de coups', 'Deux combattants échangent des coups sur un terrain de basket.'],
    ['reel-141', 'combat', 'Un contre trois', 'Un homme à la chemise dorée affronte trois adversaires qui chargent.'],
]

export const GALLERY = ITEMS.map(([id, theme, title, alt]) => {
    const src = files[`../gallery/${id}.jpg`]
    if (import.meta.env.DEV && !src) console.warn(`[galerie] fichier introuvable : src/assets/gallery/${id}.jpg`)
    if (import.meta.env.DEV && !GALLERY_THEMES.some((t) => t.id === theme)) console.warn(`[galerie] thème inconnu : ${theme}`)
    return { id, theme, title, alt, src }
})
