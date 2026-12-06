import React from 'react'
import PageHeader from '../../Compenants/PageHeader'
import { formatDate } from '../../Compenants/TimeStamp'
import { LEGAL } from '../../assets/Data/legal'

// Valeur légale pas encore fournie par l'association.
export function Missing() {
    return <span className="text-mute-soft">à compléter</span>
}

// Lignes terme / définition. Une valeur null s'affiche « à compléter ».
export function Rows({ items }) {
    return (
        <dl>
            {items.map(([term, value]) => (
                <div key={term} className="grid gap-2 border-b border-line py-5 sm:grid-cols-8 sm:gap-8 lg:py-6">
                    <dt className="text-lg font-semibold text-paper sm:col-span-3">{term}</dt>
                    <dd className="max-w-prose text-lg leading-relaxed text-mute sm:col-span-5">{value ?? <Missing />}</dd>
                </div>
            ))}
        </dl>
    )
}

export function Prose({ children }) {
    return <div className="max-w-prose space-y-5 pt-8 text-lg leading-relaxed text-paper/85">{children}</div>
}

export const linkClass = 'text-paper underline hover:text-mute'

export function ContactEmail() {
    const { email } = LEGAL.publisher
    if (!email) return <Missing />
    return (
        <a href={`mailto:${email}`} className={linkClass}>
            {email}
        </a>
    )
}

export function PublisherAddress() {
    const { street, postcode, city } = LEGAL.publisher
    return (
        <>
            {street ?? <Missing />}
            <br />
            {postcode} {city}
        </>
    )
}

export default function LegalPage({ title, lead, note, sections }) {
    return (
        <main id="contenu">
            <PageHeader title={title} lead={lead}>
                {note}
            </PageHeader>

            <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
                <nav aria-label="Sommaire" className="lg:col-span-3">
                    <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:sticky lg:top-32 lg:flex-col">
                        {sections.map((s) => (
                            <li key={s.id}>
                                <a
                                    href={`#${s.id}`}
                                    className="text-base font-medium text-mute transition-colors duration-150 hover:text-paper"
                                >
                                    {s.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="space-y-20 lg:col-span-8 lg:col-start-5">
                    {sections.map((s) => (
                        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                            <h2 id={`${s.id}-title`} className="display border-b border-line pb-6 text-[clamp(2rem,3.5vw,3rem)]">
                                {s.title}
                            </h2>
                            {s.content}
                        </section>
                    ))}

                    <p className="border-t border-line pt-6 text-sm text-mute-soft">
                        Dernière mise à jour le {formatDate(`${LEGAL.updated}T12:00:00`)}.
                    </p>
                </div>
            </div>
        </main>
    )
}
