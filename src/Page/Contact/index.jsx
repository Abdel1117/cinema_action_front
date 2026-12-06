import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import { ArrowRight, ArrowUpRight, SocialIcon } from '../../Components/Icons'
import { FESTIVAL } from '../../assets/Data/festival'
import { LEGAL } from '../../assets/Data/legal'

// L'adresse vient des informations légales : elle s'affiche dès qu'elle est renseignée dans legal.js.
const EMAIL = LEGAL.publisher.email

const DEFAULT_LEAD = EMAIL
    ? 'Une question sur le concours, le festival ou vos données ? Écrivez-nous. Les réponses aux questions les plus fréquentes sont aussi en ligne.'
    : 'Le formulaire de contact et les comptes du festival sur les réseaux arrivent bientôt. Les réponses aux questions les plus fréquentes sont déjà en ligne.'

export default function Contact({ title = 'Contact', lead = DEFAULT_LEAD }) {
    return (
        <main id="contenu">
            <PageHeader title={title} lead={lead}>
                {EMAIL && (
                    <p className="mt-8 border-t border-line pt-4 text-base">
                        <span className="block font-semibold text-paper">Nous écrire</span>
                        <a href={`mailto:${EMAIL}`} className="link-arrow mt-1 text-lg text-paper hover:text-mute">
                            {EMAIL}
                            <ArrowUpRight />
                        </a>
                    </p>
                )}
            </PageHeader>

            <section aria-labelledby="reseaux-title" className="wrap py-16 lg:py-24">
                <h2 id="reseaux-title" className="sr-only">
                    Réseaux sociaux
                </h2>
                <ul className="border-t border-line">
                    {FESTIVAL.social.map((s) => (
                        <li key={s.id} className="border-b border-line">
                            {s.href ? (
                                <a
                                    href={s.href}
                                    className="group flex items-center justify-between gap-6 py-7 transition-colors duration-150 hover:text-mute lg:py-9"
                                >
                                    <span className="flex items-center gap-5 sm:gap-8">
                                        <SocialIcon id={s.id} className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />
                                        <span className="display text-[clamp(2.5rem,7vw,5.5rem)]">{s.label}</span>
                                    </span>
                                    <ArrowUpRight className="h-7 w-7 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" />
                                </a>
                            ) : (
                                <div className="flex items-center justify-between gap-6 py-7 text-mute-soft lg:py-9">
                                    <span className="flex items-center gap-5 sm:gap-8">
                                        <SocialIcon id={s.id} className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" />
                                        <span className="display text-[clamp(2.5rem,7vw,5.5rem)]">{s.label}</span>
                                    </span>
                                    <span className="shrink-0 text-sm font-medium">Bientôt</span>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="mt-16 flex flex-col gap-3 sm:flex-row">
                    <Link to="/faq" className="btn-outline">
                        Consulter la FAQ
                        <ArrowRight />
                    </Link>
                    <Link to="/" className="btn inline-flex text-mute hover:text-paper">
                        Retour à l'accueil
                    </Link>
                </div>
            </section>
        </main>
    )
}
