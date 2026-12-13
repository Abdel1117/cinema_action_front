import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import YouTubeEmbed from '../../Components/Cookies/YouTubeEmbed'
import { ArrowRight } from '../../Components/Icons'
import { FILMS } from '../../assets/Data/selection'
import { editionLabel } from '../../assets/Data/festival'

// Les films finalistes (src/assets/Data/selection.js). Les vidéos YouTube ne se chargent qu'après consentement.

function Film({ film }) {
    return (
        <article id={film.id} aria-labelledby={`${film.id}-title`} className="grid gap-10 border-b border-line py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
            <figure className="lg:col-span-7">
                <YouTubeEmbed id={film.youtube} title={film.title} poster={film.poster} />
                <figcaption className="mt-3 border-t border-line pt-3 text-sm text-mute">
                    {film.title}, de {film.director}, sur YouTube.
                </figcaption>
            </figure>
            <div className="lg:col-span-5">
                {film.award && (
                    <p className="mb-5 inline-block border border-paper px-3 py-1.5 text-sm font-semibold text-paper">{film.award}</p>
                )}
                <h2 id={`${film.id}-title`} className="display text-[clamp(2.5rem,4vw,3.5rem)]">
                    {film.title}
                </h2>
                <p className="mt-3 text-lg text-paper">
                    De {film.director}
                    {film.duration && <span className="text-mute"> · {film.duration}</span>}
                </p>
                {film.synopsis && <p className="mt-5 max-w-prose text-base leading-relaxed text-mute">{film.synopsis}</p>}
                {film.team?.length > 0 && (
                    <dl className="mt-8 border-t border-line">
                        {film.team.map(([role, names]) => (
                            <div key={role} className="grid grid-cols-5 gap-4 border-b border-line py-3">
                                <dt className="col-span-2 text-sm text-mute">{role}</dt>
                                <dd className="col-span-3 text-base text-paper">{names}</dd>
                            </div>
                        ))}
                    </dl>
                )}
            </div>
        </article>
    )
}

export default function Selection() {
    return (
        <main id="contenu">
            <PageHeader
                title="Sélection"
                lead="Les courts métrages finalistes, projetés en compétition lors de la soirée de gala, en clôture du festival."
            >
                <dl className="mt-8 border-t border-line pt-4 text-base">
                    <dt className="font-semibold text-paper">Soirée de gala</dt>
                    <dd className="mt-1 text-mute">{editionLabel()}</dd>
                </dl>
            </PageHeader>

            {FILMS.length > 0 ? (
                <section aria-label="Films en compétition" className="wrap pb-20 lg:pb-32">
                    {FILMS.map((film) => (
                        <Film key={film.id} film={film} />
                    ))}
                </section>
            ) : (
                <section aria-labelledby="attente-title" className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-32">
                    <h2 id="attente-title" className="display text-[clamp(3rem,7vw,6rem)] lg:col-span-7">
                        Votre film en fera peut-être partie
                    </h2>
                    <div className="lg:col-span-5">
                        <p className="text-lg leading-relaxed text-mute">
                            La sélection n'est pas encore connue. Les films finalistes seront présentés ici une fois choisis
                            par le jury.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
                            <Link to="/participer" className="btn-primary">
                                Participer au concours
                                <ArrowRight />
                            </Link>
                            <Link to="/programme" className="link-arrow text-paper hover:text-mute">
                                Le programme
                            </Link>
                        </div>
                    </div>
                </section>
            )}
        </main>
    )
}
