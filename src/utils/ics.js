// Fichier d'agenda iCalendar (RFC 5545), lisible par Google Agenda, Apple Calendrier et Outlook.
// Sans dépendance : utilisé au build par scripts/vite-plugin-downloads.js.

const CRLF = '\r\n'

const escape = (value) =>
    String(value).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

// Une ligne ne dépasse pas 75 octets ; la suite repart sur une ligne qui commence par une espace.
function fold(line) {
    const encoder = new TextEncoder()
    const out = []
    let current = ''
    let size = 0
    for (const char of line) {
        const bytes = encoder.encode(char).length
        if (size + bytes > (out.length ? 74 : 75)) {
            out.push(current)
            current = ''
            size = 0
        }
        current += char
        size += bytes
    }
    out.push(current)
    return out.join(`${CRLF} `)
}

// 2027-02-01T09:00:00Z → 20270201T090000Z
const stamp = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
// 2027-05-10 → 20270510
const day = (iso) => iso.replace(/-/g, '')
// Le lendemain : la fin d'un événement « journée entière » est exclusive.
function nextDay(iso) {
    const d = new Date(`${iso}T00:00:00Z`)
    d.setUTCDate(d.getUTCDate() + 1)
    return d.toISOString().slice(0, 10)
}

// event : { uid, summary, description, location, url, start, end, allDay, alarmMinutes }
// start / end : ISO avec heure (« 2027-02-01T10:00:00+01:00 »), ou jours (« 2027-05-10 ») si allDay.
export function calendar({ name, events, now = new Date() }) {
    const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        `PRODID:-//${escape(name)}//Site web//FR`,
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        `X-WR-CALNAME:${escape(name)}`,
    ]
    for (const event of events) {
        lines.push('BEGIN:VEVENT', `UID:${event.uid}`, `DTSTAMP:${stamp(now)}`)
        if (event.allDay) {
            lines.push(`DTSTART;VALUE=DATE:${day(event.start)}`, `DTEND;VALUE=DATE:${day(nextDay(event.end || event.start))}`)
        } else {
            lines.push(`DTSTART:${stamp(new Date(event.start))}`, `DTEND:${stamp(new Date(event.end))}`)
        }
        lines.push(`SUMMARY:${escape(event.summary)}`)
        if (event.description) lines.push(`DESCRIPTION:${escape(event.description)}`)
        if (event.location) lines.push(`LOCATION:${escape(event.location)}`)
        if (event.url) lines.push(`URL:${event.url}`)
        if (event.alarmMinutes != null) {
            lines.push(
                'BEGIN:VALARM',
                'ACTION:DISPLAY',
                `DESCRIPTION:${escape(event.summary)}`,
                `TRIGGER:-PT${event.alarmMinutes}M`,
                'END:VALARM',
            )
        }
        lines.push('END:VEVENT')
    }
    lines.push('END:VCALENDAR')
    return lines.map(fold).join(CRLF) + CRLF
}
