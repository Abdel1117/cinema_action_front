import React, { useId } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import Provisional from '../../Components/Provisional'
import Question from '../../Components/Question/Question'
import { ArrowRight, Close, Search } from '../../Components/Icons'
import { QuestionGroups } from '../../assets/Data/QuestionList'

// Recherche sans accents ni majuscules : « securite » trouve « sécurité », « l'envoi » trouve « l’envoi ».
const normalize = (text) =>
    text
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .replace(/[’']/g, ' ')
        .toLowerCase()

const INDEX = QuestionGroups.map((group) => ({
    ...group,
    questions: group.questions.map((q) => ({ ...q, haystack: normalize(`${group.title} ${q.question} ${q.reponse}`) })),
}))

function filter(query) {
    const words = normalize(query).split(/\s+/).filter((w) => w.length > 1)
    if (!words.length) return INDEX
    return INDEX.map((group) => ({
        ...group,
        questions: group.questions.filter((q) => words.every((w) => q.haystack.includes(w))),
    })).filter((group) => group.questions.length > 0)
}

export default function Faq() {
    const [params, setParams] = useSearchParams()
    const query = params.get('q') || ''
    const searching = query.trim().length > 1
    const groups = filter(query)
    const count = groups.reduce((n, g) => n + g.questions.length, 0)
    const statusId = useId()

    // La recherche vit dans l'adresse (/faq?q=musique) : on peut la partager, et le bouton retour la retrouve.
    const setQuery = (value) => setParams(value ? { q: value } : {}, { replace: true })

    return (
        <main id="contenu">
            <PageHeader
                title="Questions fréquentes"
                lead="Le concours, le film, l'inscription : les réponses aux questions qu'on nous pose le plus souvent."
            >
                <Provisional className="mt-6">Réponses provisoires, en cours de validation par l'organisation.</Provisional>
            </PageHeader>

            <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
                <nav aria-label="Rubriques" className="lg:col-span-3">
                    <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:sticky lg:top-32 lg:flex-col">
                        {groups.map((group) => (
                            <li key={group.id}>
                                <a
                                    href={`#${group.id}`}
                                    className="text-base font-medium text-mute transition-colors duration-150 hover:text-paper"
                                >
                                    {group.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="lg:col-span-8 lg:col-start-5">
                    <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-16">
                        <label htmlFor="faq-recherche" className="field-label">
                            Rechercher une question
                        </label>
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-mute" />
                            <input
                                id="faq-recherche"
                                type="search"
                                className="field px-12 [&::-webkit-search-cancel-button]:appearance-none"
                                placeholder="Durée, musique, mineur, envoi…"
                                autoComplete="off"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Escape' && query) {
                                        e.preventDefault()
                                        setQuery('')
                                    }
                                }}
                                aria-describedby={statusId}
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setQuery('')
                                        document.getElementById('faq-recherche')?.focus()
                                    }}
                                    className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-mute transition-colors duration-150 hover:text-paper"
                                >
                                    <Close className="h-5 w-5" />
                                    <span className="sr-only">Effacer la recherche</span>
                                </button>
                            )}
                        </div>
                        <p id={statusId} role="status" className="field-hint min-h-5">
                            {searching
                                ? count
                                    ? `${count} réponse${count > 1 ? 's' : ''} pour « ${query.trim()} »`
                                    : `Aucune réponse pour « ${query.trim()} »`
                                : ''}
                        </p>
                    </form>

                    {groups.length > 0 ? (
                        <div className="space-y-20">
                            {groups.map((group) => (
                                <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
                                    <h2 id={`${group.id}-title`} className="display border-b border-line pb-6 text-[clamp(2rem,3.5vw,3rem)]">
                                        {group.title}
                                    </h2>
                                    {group.questions.map((q) => (
                                        // En recherche, les réponses trouvées s'ouvrent : on voit tout de suite pourquoi elles sortent.
                                        <Question key={`${q.id}-${searching}`} question={q} initialOpen={searching} />
                                    ))}
                                </section>
                            ))}
                        </div>
                    ) : (
                        <div className="border-t border-line pt-8">
                            <p className="max-w-prose text-lg leading-relaxed text-mute">
                                Aucune question ne contient tous ces mots. Essayez un mot plus court, ou parcourez les
                                conditions de participation.
                            </p>
                            <button type="button" onClick={() => setQuery('')} className="btn-outline mt-8">
                                Voir toutes les questions
                            </button>
                        </div>
                    )}

                    <div className="mt-20 border border-line p-8 lg:p-10">
                        <h2 className="text-2xl font-semibold text-paper">Vous ne trouvez pas votre réponse ?</h2>
                        <p className="mt-3 max-w-prose text-base leading-relaxed text-mute">
                            Le formulaire de contact arrive bientôt. En attendant, les conditions de participation
                            détaillent la durée, le thème, les formats et la sécurité.
                        </p>
                        <Link to="/participer" className="link-arrow mt-6 text-paper hover:text-mute">
                            Conditions de participation
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    )
}
