// Événements proposés en « Ajouter à mon agenda » : un fichier .ics par événement, servi sous /agenda/.
// Les fichiers sont écrits au build (scripts/vite-plugin-downloads.js), à partir de festival.js.
// Ce fichier est aussi lu par Node au build : ses imports gardent l'extension .js.

import { FESTIVAL } from './assets/Data/festival.js'

export const CALENDAR_FILES = {
    opening: '/agenda/ouverture-des-inscriptions.ics',
    edition: '/agenda/cine-action-festival.ics',
}

// Un événement n'est proposé que s'il est daté et à venir.
export function calendarAvailable(id, now = Date.now()) {
    if (id === 'opening') return new Date(FESTIVAL.registrationOpens).getTime() > now
    if (id === 'edition') {
        const { start, end } = FESTIVAL.edition
        return Boolean(start) && new Date(`${end || start}T23:59:59+01:00`).getTime() > now
    }
    return false
}

const PROVISIONAL = 'Date provisoire : vérifiez-la sur le site du festival avant de vous organiser.'

// site : adresse publique du site, ou null. Retourne les événements datés, sous la forme attendue par utils/ics.js.
export function calendarEvents(site) {
    const host = site ? new URL(site).host : 'cine-action-festival'
    const link = (path) => (site ? `${site}${path}` : undefined)
    const note = FESTIVAL.provisional ? `\n\n${PROVISIONAL}` : ''
    const events = {}

    const opens = new Date(FESTIVAL.registrationOpens)
    events.opening = {
        uid: `ouverture-des-inscriptions@${host}`,
        summary: `Ouverture des inscriptions · ${FESTIVAL.name}`,
        description: `Les inscriptions au concours de courts métrages d'action ouvrent, et le thème imposé est dévoilé.${link('/inscription') ? `\n\nS'inscrire : ${link('/inscription')}` : ''}${note}`,
        url: link('/participer'),
        start: opens.toISOString(),
        end: new Date(opens.getTime() + 60 * 60 * 1000).toISOString(),
        alarmMinutes: 15,
    }

    const { start, end, venue } = FESTIVAL.edition
    if (start) {
        events.edition = {
            uid: `edition-${start}@${host}`,
            summary: FESTIVAL.name,
            description: `Une semaine consacrée au cinéma d'action : forum, exposition, démonstrations et soirée de gala.${link('/programme') ? `\n\nProgramme : ${link('/programme')}` : ''}${note}`,
            location: venue ? [venue.name, venue.address, [venue.postcode, venue.city].filter(Boolean).join(' ')].filter(Boolean).join(', ') : undefined,
            url: link('/programme'),
            start,
            end: end || start,
            allDay: true,
        }
    }
    return events
}
