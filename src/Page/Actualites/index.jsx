import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import AddToCalendar from '../../Components/AddToCalendar'
import { ArrowRight, Feed } from '../../Components/Icons'
import { NEWS } from '../../content/news'
import { RSS } from '../../seo'
import { formatDate } from '../../utils/date'

// Le flux RSS n'existe qu'une fois l'adresse du site connue (VITE_SITE_URL) ; en développement, il est servi à la volée.
const HAS_FEED = Boolean(import.meta.env.VITE_SITE_URL) || import.meta.env.DEV

export function FeedLink({ className = '' }) {
    if (!HAS_FEED || !NEWS.length) return null
    return (
        <a href={RSS.path} className={`link-arrow ${className}`}>
            <Feed className="h-4 w-4 shrink-0" />
            S'abonner au flux RSS
        </a>
    )
}

// Liste d'annonces, de la plus récente à la plus ancienne. Utilisée aussi sur l'accueil (limit).
export function NewsList({ items = NEWS, headingLevel = 2 }) {
    const Heading = `h${headingLevel}`
    return (
        <ol className="border-t border-line">
            {items.map((article) => (
                <li key={article.slug} className="border-b border-line">
                    <Link
                        to={`/actualites/${article.slug}`}
                        className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8 lg:py-10"
                    >
                        <time dateTime={article.date} className="text-sm text-mute md:col-span-3 md:pt-1.5">
                            {formatDate(article.date)}
                            {article.draft && <span className="ml-2 text-signal-text">· brouillon</span>}
                        </time>
                        <span className="md:col-span-7">
                            <Heading className="text-2xl font-semibold leading-snug text-paper transition-colors duration-150 group-hover:text-mute">
                                {article.title}
                            </Heading>
                            <span className="mt-3 block max-w-prose text-base leading-relaxed text-mute">{article.description}</span>
                        </span>
                        <span className="hidden justify-end md:col-span-2 md:flex md:pt-1.5" aria-hidden="true">
                            <ArrowRight className="h-6 w-6 text-paper transition-transform duration-300 ease-out group-hover:translate-x-1" />
                        </span>
                    </Link>
                </li>
            ))}
        </ol>
    )
}

export default function Actualites() {
    return (
        <main id="contenu">
            <PageHeader title="Actualités" lead="Les annonces du festival : dates, thème du concours, sélection et programme.">
                <FeedLink className="mt-6 text-paper hover:text-mute" />
            </PageHeader>

            <section aria-label="Annonces" className="wrap py-16 lg:py-24">
                {NEWS.length > 0 ? (
                    <NewsList />
                ) : (
                    <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
                        <p className="max-w-prose text-xl leading-relaxed text-paper lg:col-span-7">
                            Aucune annonce pour l'instant. Les dates, le thème du concours et la sélection seront publiés
                            ici.
                        </p>
                        <div className="flex flex-col gap-4 lg:col-span-5">
                            <AddToCalendar event="opening" className="text-paper hover:text-mute">
                                Ouverture des inscriptions dans mon agenda
                            </AddToCalendar>
                            <Link to="/programme" className="link-arrow text-paper hover:text-mute">
                                Le programme
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                )}
            </section>
        </main>
    )
}
