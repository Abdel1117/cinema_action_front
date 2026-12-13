import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import AddToCalendar from '../../Components/AddToCalendar'
import { ArrowRight, ArrowUpRight, Pin } from '../../Components/Icons'
import { CRAFTS, FESTIVAL, STRANDS, editionLabel } from '../../assets/Data/festival'
import { JURY, PARTNERS, PRIZES } from '../../assets/Data/programme'
import { FILMS } from '../../assets/Data/selection'
import { NEWS } from '../../content/news'
import { calendarAvailable } from '../../calendar'
import { formatDate, formatRange } from '../../utils/date'

// Tout ce qui n'est pas encore confirmé s'affiche « à annoncer » : les données viennent de festival.js et programme.js.
// Les grilles du jury et des partenaires sont tracées par les bords des cases : une dernière rangée incomplète
// ne laisse pas de case vide.

const SECTIONS = [
    { id: 'semaine', label: 'La semaine' },
    { id: 'prix', label: 'Les prix' },
    { id: 'jury', label: 'Le jury' },
    { id: 'partenaires', label: 'Partenaires' },
    { id: 'acces', label: 'Accès' },
]

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

function strandDate(date) {
    if (!date) return null
    return capitalize(Array.isArray(date) ? formatRange(date[0], date[1]) : formatDate(date))
}

function Announced({ children }) {
    return <span className="text-mute-soft">{children}</span>
}

// Date, horaires et lieu d'un temps fort. Tant que rien n'est fixé, une seule ligne plutôt que trois « à annoncer ».
function Schedule({ strand, venue }) {
    const rows = [
        ['Date', strandDate(strand.date)],
        ['Horaires', strand.hours],
        ['Lieu', strand.place || (venue && venue.name)],
    ]
    const position = 'md:col-span-8 md:col-start-5 lg:col-span-4 lg:col-start-auto'
    if (rows.every(([, value]) => !value)) {
        return (
            <p className={`text-base lg:pt-1 ${position}`}>
                <Announced>Date, horaires et lieu à annoncer</Announced>
            </p>
        )
    }
    return (
        <dl className={`border-t border-line lg:border-t-0 ${position}`}>
            {rows.map(([term, value]) => (
                <div key={term} className="grid grid-cols-3 gap-4 border-b border-line py-3">
                    <dt className="text-sm text-mute">{term}</dt>
                    <dd className="col-span-2 text-base text-paper">{value || <Announced>À annoncer</Announced>}</dd>
                </div>
            ))}
        </dl>
    )
}

function SectionHead({ id, title, lead }) {
    return (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 id={`${id}-title`} className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-7">
                {title}
            </h2>
            {lead && <p className="max-w-prose text-base leading-relaxed text-mute lg:col-span-5">{lead}</p>}
        </div>
    )
}

// La carte OpenStreetMap ne se charge qu'à la demande : avant le clic, aucune requête ne part vers OpenStreetMap.
function VenueMap({ venue }) {
    const [shown, setShown] = useState(false)
    const { lat, lon } = venue
    const bbox = [lon - 0.01, lat - 0.006, lon + 0.01, lat + 0.006].join(',')
    const osm = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`

    return (
        <figure>
            <div className="aspect-[4/3] w-full border border-paper-line">
                {shown ? (
                    <iframe
                        className="h-full w-full"
                        title={`Carte : ${venue.name}`}
                        src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`}
                    />
                ) : (
                    <div className="flex h-full flex-col items-start justify-end gap-5 p-6 sm:p-8">
                        <p className="max-w-sm text-base leading-relaxed text-mute-ink">
                            La carte est fournie par OpenStreetMap. L'afficher transmet votre adresse IP à la fondation
                            OpenStreetMap.
                        </p>
                        <button type="button" onClick={() => setShown(true)} className="btn-outline-dark">
                            <Pin />
                            Afficher la carte
                        </button>
                    </div>
                )}
            </div>
            <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper-line pt-3 text-sm text-mute-ink">
                <span>Carte © les contributeurs d'OpenStreetMap</span>
                <a href={osm} className="link-arrow text-ink hover:text-mute-ink">
                    Ouvrir dans OpenStreetMap
                    <ArrowUpRight />
                </a>
                <a href={`https://www.openstreetmap.org/directions?to=${lat}%2C${lon}`} className="link-arrow text-ink hover:text-mute-ink">
                    Itinéraire
                    <ArrowUpRight />
                </a>
            </figcaption>
        </figure>
    )
}

export default function Programme() {
    const { venue } = FESTIVAL.edition
    const openingAhead = calendarAvailable('opening')

    return (
        <main id="contenu">
            <PageHeader
                title="Programme"
                lead="Une semaine, quatre temps : le forum des métiers de l'ombre, l'exposition, la journée de démonstrations et la soirée de gala."
            >
                <dl className="mt-8 border-t border-line pt-4 text-base">
                    <dt className="font-semibold text-paper">Prochaine édition</dt>
                    <dd className="mt-1 text-mute">{editionLabel()}</dd>
                </dl>
                <AddToCalendar event="edition" className="mt-6 text-paper hover:text-mute">
                    Ajouter le festival à mon agenda
                </AddToCalendar>
            </PageHeader>

            <nav aria-label="Sur cette page" className="border-b border-line">
                <ul className="wrap flex flex-wrap gap-x-8 gap-y-2 py-5">
                    {SECTIONS.map((s) => (
                        <li key={s.id}>
                            <a href={`#${s.id}`} className="text-base font-medium text-mute transition-colors duration-150 hover:text-paper">
                                {s.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <section id="semaine" aria-labelledby="semaine-title" className="wrap py-20 lg:py-32">
                <SectionHead
                    id="semaine"
                    title="La semaine"
                    lead="Du forum à la soirée de gala. Les dates, les horaires et les lieux de chaque temps fort sont publiés ici dès qu'ils sont fixés."
                />
                <ol className="mt-12 border-t border-line">
                    {STRANDS.map((strand) => (
                        <li key={strand.id} className="grid gap-6 border-b border-line py-8 md:grid-cols-12 md:gap-8 lg:py-10">
                            <h3 className="display text-[clamp(2.5rem,4vw,3.75rem)] md:col-span-4">{strand.title}</h3>
                            <div className="md:col-span-8 lg:col-span-4">
                                <p className="text-lg font-semibold text-paper">{strand.lead}</p>
                                <p className="mt-3 max-w-prose text-base leading-relaxed text-mute">{strand.text}</p>
                                {strand.id === 'gala' && FILMS.length > 0 && (
                                    <Link to="/selection" className="link-arrow mt-5 text-paper hover:text-mute">
                                        Les films en compétition
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                )}
                            </div>
                            <Schedule strand={strand} venue={venue} />
                        </li>
                    ))}
                </ol>
            </section>

            <section id="prix" aria-labelledby="prix-title" className="border-t border-line">
                <div className="wrap py-20 lg:py-32">
                    <SectionHead
                        id="prix"
                        title="Les prix"
                        lead="Le festival récompense ceux qui coordonnent l'action, ceux qui la filment et ceux qui la font."
                    />
                    {PRIZES.length > 0 ? (
                        <ul className="mt-12 border-t border-line">
                            {PRIZES.map((prize) => (
                                <li key={prize.name} className="grid gap-3 border-b border-line py-8 lg:grid-cols-12 lg:gap-8">
                                    <h3 className="text-2xl font-semibold text-paper lg:col-span-5">{prize.name}</h3>
                                    <p className="max-w-prose text-base leading-relaxed text-mute lg:col-span-5">{prize.text}</p>
                                    {prize.reward && <p className="text-base font-semibold text-paper lg:col-span-2 lg:text-right">{prize.reward}</p>}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <>
                            <ul className="mt-12 border-t border-line">
                                {CRAFTS.map((craft) => (
                                    <li key={craft.verb} className="grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8">
                                        <h3 className="display text-[clamp(2.5rem,4vw,3.5rem)] lg:col-span-5">{craft.verb}</h3>
                                        <div className="lg:col-span-7">
                                            <p className="text-lg font-semibold text-paper">{craft.who}</p>
                                            <p className="mt-2 max-w-prose text-base leading-relaxed text-mute">{craft.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-8 max-w-prose text-base leading-relaxed text-mute">
                                Le nombre de prix, leur intitulé et leur dotation seront annoncés avec le règlement officiel.
                            </p>
                        </>
                    )}
                </div>
            </section>

            <section id="jury" aria-labelledby="jury-title" className="border-t border-line">
                <div className={`wrap ${JURY.length ? 'py-20 lg:py-32' : 'py-16 lg:py-24'}`}>
                    <SectionHead
                        id="jury"
                        title="Le jury"
                        lead={`Le jury examine les films reçus et désigne les finalistes projetés lors de la soirée de gala.${JURY.length ? '' : ' Sa composition sera annoncée ici.'}`}
                    />
                    {JURY.length > 0 ? (
                        <ul className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
                            {JURY.map((member) => (
                                <li key={member.name} className="border-b border-r border-line p-6 lg:p-8">
                                    {member.photo && (
                                        <img src={member.photo} alt="" loading="lazy" className="mb-6 aspect-[4/5] w-full object-cover" />
                                    )}
                                    <h3 className="text-xl font-semibold text-paper">{member.name}</h3>
                                    <p className="mt-1 text-base text-mute">{member.role}</p>
                                    {member.bio && <p className="mt-4 text-base leading-relaxed text-mute">{member.bio}</p>}
                                </li>
                            ))}
                        </ul>
                    ) : null}
                </div>
            </section>

            <section id="partenaires" aria-labelledby="partenaires-title" className="border-t border-line">
                <div className={`wrap ${PARTNERS.length ? 'py-20 lg:py-32' : 'py-16 lg:py-24'}`}>
                    <SectionHead
                        id="partenaires"
                        title="Partenaires"
                        lead={PARTNERS.length > 0 ? 'Ils soutiennent le festival.' : "Les partenaires de l'édition seront présentés ici."}
                    />
                    {PARTNERS.length > 0 ? (
                        <ul className="mt-12 grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
                            {PARTNERS.map((partner) => {
                                const body = partner.logo ? (
                                    <img src={partner.logo} alt={partner.name} loading="lazy" className="max-h-16 w-auto max-w-full object-contain" />
                                ) : (
                                    <span className="text-lg font-semibold text-paper">{partner.name}</span>
                                )
                                return (
                                    <li key={partner.name} className="border-b border-r border-line">
                                        {partner.href ? (
                                            <a href={partner.href} className="flex h-full min-h-32 items-center p-6 transition-colors duration-150 hover:bg-ink-raised">
                                                {body}
                                            </a>
                                        ) : (
                                            <div className="flex h-full min-h-32 items-center p-6">{body}</div>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    ) : null}
                    <p className="mt-8 border-t border-line pt-6 text-base text-mute">
                        Vous souhaitez soutenir le festival ?{' '}
                        <Link to="/contact" className="font-semibold text-paper underline hover:text-mute">
                            Écrivez-nous
                        </Link>
                    </p>
                </div>
            </section>

            <section id="acces" aria-labelledby="acces-title" className="on-paper bg-paper text-ink">
                <div className="wrap py-20 lg:py-32">
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
                        <h2 id="acces-title" className="display text-[clamp(2.25rem,4.5vw,4rem)] lg:col-span-7">
                            Accès
                        </h2>
                        <p className="max-w-prose text-base leading-relaxed text-mute-ink lg:col-span-5">
                            {venue
                                ? `${venue.name}, ${venue.city}.`
                                : "Le lieu de la prochaine édition sera annoncé avec les dates. L'adresse, les transports et la carte s'afficheront ici."}
                        </p>
                    </div>
                    {venue && (
                        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
                            <dl className="border-t border-ink lg:col-span-5">
                                {[
                                    ['Lieu', venue.name],
                                    ['Adresse', [venue.address, [venue.postcode, venue.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')],
                                    [
                                        'Transports',
                                        venue.transport?.length ? (
                                            <ul className="space-y-1">
                                                {venue.transport.map((line) => (
                                                    <li key={line}>{line}</li>
                                                ))}
                                            </ul>
                                        ) : null,
                                    ],
                                    ['Accessibilité', venue.accessibility],
                                ]
                                    .filter(([, value]) => value)
                                    .map(([term, value]) => (
                                        <div key={term} className="border-b border-paper-line py-4">
                                            <dt className="text-sm text-mute-ink">{term}</dt>
                                            <dd className="mt-1 text-base font-medium">{value}</dd>
                                        </div>
                                    ))}
                            </dl>
                            {Number.isFinite(venue.lat) && Number.isFinite(venue.lon) && (
                                <div className="lg:col-span-6 lg:col-start-7">
                                    <VenueMap venue={venue} />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {(openingAhead || NEWS.length > 0) && (
                <section aria-labelledby="suivre-title">
                    <div className="wrap flex flex-col gap-8 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
                        <div>
                            <h2 id="suivre-title" className="display text-[clamp(3rem,7vw,6rem)]">
                                Ne rien manquer
                            </h2>
                            <p className="mt-4 max-w-prose text-lg leading-relaxed text-mute">
                                Le programme se complète au fil des annonces.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                            <AddToCalendar event="opening" className="text-paper hover:text-mute">
                                Ouverture des inscriptions dans mon agenda
                            </AddToCalendar>
                            {NEWS.length > 0 && (
                                <Link to="/actualites" className="link-arrow text-paper hover:text-mute">
                                    Les actualités
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            )}
                        </div>
                    </div>
                </section>
            )}
        </main>
    )
}
