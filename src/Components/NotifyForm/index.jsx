import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FESTIVAL } from '../../assets/Data/festival'
import { notifyAvailable, subscribeToOpening } from '../../services/notify'
import { Check } from '../Icons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// « Me prévenir » : une adresse e-mail, un seul message le jour de l'ouverture des inscriptions.
export default function NotifyForm({ className = '' }) {
    const [email, setEmail] = useState('')
    const [website, setWebsite] = useState('')
    const [status, setStatus] = useState('idle') // idle | sending | done
    const [error, setError] = useState(null)
    const inputRef = useRef(null)
    const [opened] = useState(() => new Date(FESTIVAL.registrationOpens).getTime() <= Date.now())
    if (!notifyAvailable || opened) return null

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (status === 'sending') return
        const value = email.trim()
        const problem = !value
            ? 'Indiquez votre adresse e-mail.'
            : !EMAIL_RE.test(value)
              ? "Cette adresse e-mail n'est pas valide."
              : null
        setError(problem)
        if (problem) {
            inputRef.current?.focus()
            return
        }

        setStatus('sending')
        try {
            await subscribeToOpening({ email: value, website })
            setStatus('done')
        } catch {
            setStatus('idle')
            setError("L'envoi n'a pas abouti. Vérifiez votre connexion et réessayez.")
            inputRef.current?.focus()
        }
    }

    if (status === 'done') {
        return (
            <div role="status" className={`flex items-start gap-4 border border-paper/25 bg-ink/50 p-4 ${className}`}>
                <span className="grid h-8 w-8 shrink-0 place-items-center bg-signal text-white">
                    <Check />
                </span>
                <p className="text-sm leading-relaxed text-paper">
                    C'est noté. Nous vous écrirons à <span className="font-semibold">{email.trim()}</span> le jour de
                    l'ouverture.
                </p>
            </div>
        )
    }

    const describedBy = error ? 'notify-error' : 'notify-hint'

    return (
        <form onSubmit={handleSubmit} noValidate className={className}>
            <label htmlFor="notify-email" className="field-label">
                Recevoir l'alerte d'ouverture
            </label>
            <div className="flex">
                <input
                    ref={inputRef}
                    id="notify-email"
                    className="field min-w-0 flex-1"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="nom@exemple.fr"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                        if (error) setError(null)
                    }}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={describedBy}
                />
                <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn shrink-0 border border-paper bg-paper px-5 text-ink hover:border-paper-line hover:bg-paper-line disabled:cursor-wait disabled:opacity-70"
                >
                    {status === 'sending' ? 'Envoi…' : 'Me prévenir'}
                </button>
            </div>

            {/* Champ piège : invisible pour les visiteurs, rempli par les robots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="notify-website">Ne pas remplir</label>
                <input
                    id="notify-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />
            </div>

            {error ? (
                <p id="notify-error" className="field-error">
                    {error}
                </p>
            ) : (
                <p id="notify-hint" className="field-hint">
                    Un seul e-mail, le jour de l'ouverture.{' '}
                    <Link to="/confidentialite#alerte" className="text-paper underline hover:text-mute">
                        Vos données
                    </Link>
                </p>
            )}
        </form>
    )
}
