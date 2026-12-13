import React from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import Provisional from '../../Components/Provisional'
import YouTubeEmbed from '../../Components/Cookies/YouTubeEmbed'
import still from '../../assets/stills/reel-116.jpg'
import FilmCheck from '../../Components/FilmCheck'
import KitList from '../../Components/KitList'
import { ArrowRight, Download } from '../../Components/Icons'
import { FESTIVAL } from '../../assets/Data/festival'
import { RULES, SPECS } from '../../assets/Data/rules'
import { KIT, kitHref } from '../../assets/Data/kit'

const REGLEMENT = KIT.find((doc) => doc.id === 'reglement')

export default function Participer() {
    return (
        <main id="contenu">
            <PageHeader
                title="Participer"
                lead={`Un court métrage d'action de ${FESTIVAL.filmDuration}, sur un thème imposé. Voici ce qu'il faut savoir avant de tourner.`}
            >
                <Link to="/inscription" className="btn-primary mt-8">
                    S'inscrire au concours
                    <ArrowRight />
                </Link>
            </PageHeader>

            <section aria-labelledby="regles-title" className="wrap py-20 lg:py-32">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-32">
                            <h2 id="regles-title" className="display text-[clamp(2.25rem,4.5vw,4rem)]">
                                Les conditions
                            </h2>
                            <p className="mt-5 max-w-sm text-base leading-relaxed text-mute">
                                L'essentiel du règlement. Le règlement complet fait foi et doit être accepté lors de
                                l'inscription.
                            </p>
                            <Provisional className="mt-6">Règlement provisoire, en cours de validation par l'organisation.</Provisional>
                            <a href={kitHref(REGLEMENT)} className="link-arrow mt-6 flex w-fit text-paper hover:text-mute">
                                Lire le règlement complet
                                <span className="sr-only"> (PDF)</span>
                                <Download className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                    <dl className="border-t border-line lg:col-span-8">
                        {RULES.map(([term, text]) => (
                            <div key={term} className="grid gap-2 border-b border-line py-6 sm:grid-cols-8 sm:gap-8 lg:py-8">
                                <dt className="text-lg font-semibold text-paper sm:col-span-2">{term}</dt>
                                <dd className="max-w-prose text-lg leading-relaxed text-mute sm:col-span-6">{text}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section aria-labelledby="specs-title" className="on-paper bg-paper text-ink">
                <div className="wrap py-20 lg:py-32">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
                        <h2 id="specs-title" className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-7">
                            Spécifications techniques
                        </h2>
                        <div className="lg:col-span-5">
                            <p className="text-base leading-relaxed text-mute-ink">
                                Un fichier conforme passe directement en projection. Les valeurs définitives figurent dans
                                le règlement officiel.
                            </p>
                            <Provisional tone="light" className="mt-4">Spécifications provisoires, en cours de validation.</Provisional>
                        </div>
                    </div>
                    <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
                        {SPECS.map((group) => (
                            <section key={group.title} aria-labelledby={`spec-${group.title}`}>
                                <h3 id={`spec-${group.title}`} className="border-b border-ink pb-4 text-2xl font-semibold">
                                    {group.title}
                                </h3>
                                <dl>
                                    {group.rows.map(([term, value]) => (
                                        <div key={term} className="border-b border-paper-line py-4">
                                            <dt className="text-sm text-mute-ink">{term}</dt>
                                            <dd className="mt-1 text-base font-medium">{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        ))}
                    </div>
                </div>
            </section>

            <section id="verifier" aria-labelledby="verifier-title" className="wrap py-20 lg:py-32">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-32">
                            <h2 id="verifier-title" className="display text-[clamp(2.25rem,4.5vw,4rem)]">
                                Vérifier votre film
                            </h2>
                            <p className="mt-5 max-w-sm text-base leading-relaxed text-mute">
                                Avant l'envoi, contrôlez la durée, la définition et le format de votre fichier. Il reste sur
                                votre appareil : rien n'est envoyé.
                            </p>
                        </div>
                    </div>
                    <div className="lg:col-span-8">
                        <FilmCheck />
                    </div>
                </div>
            </section>

            <section id="kit" aria-labelledby="kit-title" className="border-t border-line">
                <div className="wrap py-20 lg:py-32">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
                        <h2 id="kit-title" className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-7">
                            Le kit du candidat
                        </h2>
                        <div className="lg:col-span-5">
                            <p className="text-base leading-relaxed text-mute">
                                Le règlement, la check-list technique et les autorisations à faire signer. À télécharger, à
                                imprimer, puis à joindre à l'envoi du film.
                            </p>
                            <Provisional className="mt-4">Documents provisoires, en cours de validation.</Provisional>
                        </div>
                    </div>
                    <div className="mt-12">
                        <KitList />
                    </div>
                </div>
            </section>

            <section aria-labelledby="exemple-title" className="border-t border-line">
                <div className="wrap py-20 lg:py-32">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
                        <h2 id="exemple-title" className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-7">
                            Un exemple pour vous aider
                        </h2>
                        <p className="text-base leading-relaxed text-mute lg:col-span-5">
                            Rythme, lisibilité des coups, travail de la caméra : regardez comment l'action se construit avant
                            d'écrire la vôtre.
                        </p>
                    </div>
                    <figure className="mt-10">
                        <YouTubeEmbed id="53rv31Bc5HM" title="Présentation de Serge Crozon" poster={still} />
                        <figcaption className="mt-3 border-t border-line pt-3 text-sm text-mute">
                            Présentation de Serge Crozon, sur YouTube.
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section aria-labelledby="pret-title" className="border-t border-line">
                <div className="wrap flex flex-col gap-8 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
                    <h2 id="pret-title" className="display text-[clamp(3rem,7vw,6rem)]">
                        Prêt à tourner ?
                    </h2>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
                        <Link to="/inscription" className="btn-primary">
                            S'inscrire au concours
                            <ArrowRight />
                        </Link>
                        <Link to="/faq" className="link-arrow text-paper hover:text-mute">
                            Questions fréquentes
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
