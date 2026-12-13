import React, { useState } from 'react'
import { CALENDAR_FILES, calendarAvailable } from '../../calendar'
import { Calendar } from '../Icons'

// « Ajouter à mon agenda » : un fichier .ics que Google Agenda, Apple Calendrier et Outlook savent ouvrir.
// Rien ne s'affiche tant que l'événement n'est pas daté, ni une fois passé.
export default function AddToCalendar({ event, className = '', children = 'Ajouter à mon agenda' }) {
    const [available] = useState(() => calendarAvailable(event))
    if (!available) return null
    return (
        <a href={CALENDAR_FILES[event]} className={`link-arrow ${className}`}>
            <Calendar className="h-4 w-4 shrink-0" />
            {children}
        </a>
    )
}
