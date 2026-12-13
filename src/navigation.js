// Liens du menu et du pied de page. Les pages encore vides (aucune actualité publiée, sélection pas annoncée)
// restent accessibles à leur adresse mais n'apparaissent pas dans le menu.

import { NAV_LINKS } from './assets/Data/festival'
import { FILMS } from './assets/Data/selection'
import { NEWS } from './content/news'

const EMPTY = {
    '/actualites': NEWS.length === 0,
    '/selection': FILMS.length === 0,
}

export const MAIN_LINKS = NAV_LINKS.filter((link) => !(link.hideWhenEmpty && EMPTY[link.to]))
