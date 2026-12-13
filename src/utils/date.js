// Dates et durées en français. Les dates s'affichent à l'heure de Paris, où se tient le festival.
// Fichier sans dépendance : il sert aussi au build (calendriers .ics, PDF du kit du candidat).

const TZ = 'Europe/Paris'
const DAY_ONLY = /^\d{4}-\d{2}-\d{2}$/

// « 2027-05-10 » est un jour, sans heure : on le place à midi UTC pour qu'il reste le même jour à Paris.
export function toDate(iso) {
    return DAY_ONLY.test(iso) ? new Date(`${iso}T12:00:00Z`) : new Date(iso)
}

function parts(iso) {
    const values = {}
    for (const p of new Intl.DateTimeFormat('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hourCycle: 'h23',
        timeZone: TZ,
    }).formatToParts(toDate(iso))) {
        values[p.type] = p.value
    }
    return {
        day: values.day === '1' ? '1er' : values.day,
        month: values.month,
        year: values.year,
        hour: Number(values.hour),
        minute: Number(values.minute),
    }
}

// « 1er février 2027 »
export function formatDate(iso) {
    const { day, month, year } = parts(iso)
    return `${day} ${month} ${year}`
}

// « du 10 au 16 mai 2027 », « du 30 avril au 6 mai 2027 », « 10 mai 2027 » pour un seul jour.
export function formatRange(start, end) {
    if (!end || end === start) return formatDate(start)
    const s = parts(start)
    const e = parts(end)
    if (s.year !== e.year) return `du ${formatDate(start)} au ${formatDate(end)}`
    if (s.month !== e.month) return `du ${s.day} ${s.month} au ${e.day} ${e.month} ${e.year}`
    return `du ${s.day} au ${e.day} ${e.month} ${e.year}`
}

// « 10 h », « 10 h 30 »
export function formatTime(iso) {
    const { hour, minute } = parts(iso)
    return minute ? `${hour} h ${String(minute).padStart(2, '0')}` : `${hour} h`
}

// 150 → « 2 min 30 » ; 120 → « 2 min » ; 45 → « 45 s ».
export function formatDuration(seconds) {
    const total = Math.round(seconds)
    const min = Math.floor(total / 60)
    const sec = total % 60
    if (!min) return `${sec} s`
    return sec ? `${min} min ${String(sec).padStart(2, '0')}` : `${min} min`
}
