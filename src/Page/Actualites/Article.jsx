import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from '../../Components/Icons'
import { findArticle } from '../../content/news'
import { formatDate } from '../../utils/date'
import { FeedLink } from '.'

// Une annonce (src/content/actualites/<adresse>.md). Son texte est déjà converti en HTML au build.
export default function Article({ notFound }) {
    const { slug } = useParams()
    const navigate = useNavigate()
    const article = findArticle(slug)
    if (!article) return notFound

    // Un lien du texte vers une page du site (/participer) reste dans l'application, sans recharger la page.
    const followInternalLink = (e) => {
        const link = e.target.closest('a')
        if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        const href = link.getAttribute('href') || ''
        if (!href.startsWith('/') || href.startsWith('//') || /\.\w+($|[?#])/.test(href)) return
        e.preventDefault()
        navigate(href)
    }

    return (
        <main id="contenu">
            <article aria-labelledby="article-title">
                <header className="border-b border-line">
                    <div className="wrap pb-14 pt-12 lg:pb-20 lg:pt-16">
                        <Link to="/actualites" className="link-arrow text-sm text-mute no-underline hover:text-paper">
                            <ArrowLeft className="h-4 w-4" />
                            Actualités
                        </Link>
                        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-8">
                            <h1 id="article-title" className="display text-[clamp(3rem,7vw,6rem)] lg:col-span-9">
                                {article.title}
                            </h1>
                            <div className="self-end lg:col-span-3 lg:pb-2">
                                <time dateTime={article.date} className="text-base text-mute">
                                    {formatDate(article.date)}
                                </time>
                                {article.draft && <p className="mt-1 text-sm text-signal-text">Brouillon : visible en développement seulement.</p>}
                            </div>
                        </div>
                        <p className="mt-8 max-w-prose text-lg leading-relaxed text-mute sm:text-xl">{article.description}</p>
                    </div>
                </header>

                <div className="wrap py-16 lg:py-24">
                    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
                        <div className="lg:col-span-8">
                            {article.image && (
                                <figure className="mb-14">
                                    <img src={article.image} alt={article.imageAlt} className="aspect-video w-full object-cover" />
                                    {article.imageCredit && (
                                        <figcaption className="mt-3 border-t border-line pt-3 text-sm text-mute">{article.imageCredit}</figcaption>
                                    )}
                                </figure>
                            )}
                            {/* Texte rédigé par l'association dans le dépôt, converti au build : pas de contenu tiers. */}
                            <div className="news-prose" onClick={followInternalLink} dangerouslySetInnerHTML={{ __html: article.html }} />

                            <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-8">
                                <Link to="/actualites" className="btn-outline">
                                    Toutes les actualités
                                </Link>
                                <FeedLink className="text-paper hover:text-mute" />
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    )
}
