import React from 'react'
import { FESTIVAL } from '../../assets/Data/festival'

// Mention visible tant que FESTIVAL.provisional vaut true (ou tant que `when` est vrai, si fourni).
export default function Provisional({
    children = "Provisoire, en cours de validation par l'organisation.",
    className = '',
    tone = 'dark',
    when = FESTIVAL.provisional,
}) {
    if (!when) return null
    const colors = tone === 'light' ? 'border-paper-line text-mute-ink' : 'border-line-strong text-mute'
    return <p className={`inline-block border px-3 py-1.5 text-sm ${colors} ${className}`}>{children}</p>
}
