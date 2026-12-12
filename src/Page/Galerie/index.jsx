import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import PageHeader from '../../Components/PageHeader'
import { ArrowLeft, ArrowRight, Close } from '../../Components/Icons'
import { GALLERY, GALLERY_CREDIT, GALLERY_THEMES } from '../../assets/Data/gallery'

const PER_PAGE = 12

const COUNTS = Object.fromEntries(GALLERY_THEMES.map((t) => [t.id, GALLERY.filter((item) => item.theme === t.id).length]))
const themeLabel = (id) => GALLERY_THEMES.find((t) => t.id === id)?.label

// Thème et page vivent dans l'adresse (/galerie?theme=cascades&page=2) : partageables, et le bouton retour fonctionne.
function searchFor(theme, page) {
    const params = new URLSearchParams()
    if (theme) params.set('theme', theme)
    if (page > 1) params.set('page', String(page))
    const search = params.toString()
    return search ? `?${search}` : ''
}

// 1 … 4 5 6 … 12 au-delà de 7 pages ; toutes les pages sinon.
function pageList(current, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
    const shown = [...new Set([1, current - 1, current, current + 1, total])]
        .filter((p) => p >= 1 && p <= total)
        .sort((a, b) => a - b)
    return shown.flatMap((p, i) => (i > 0 && p - shown[i - 1] > 1 ? [`gap-${p}`, p] : [p]))
}

export default function Galerie() {
    const [params, setParams] = useSearchParams()
    const { pathname } = useLocation()
    const [viewing, setViewing] = useState(null)
    const resultsRef = useRef(null)
    const statusRef = useRef(null)

    const requested = params.get('theme')
    const theme = GALLERY_THEMES.some((t) => t.id === requested) ? requested : null
    const items = theme ? GALLERY.filter((item) => item.theme === theme) : GALLERY
    const total = Math.max(1, Math.ceil(items.length / PER_PAGE))
    const page = Math.min(Math.max(1, Number.parseInt(params.get('page'), 10) || 1), total)
    const start = (page - 1) * PER_PAGE
    const pageItems = items.slice(start, start + PER_PAGE)

    // Changement de page : on remonte en haut des résultats et le focus suit, pour le clavier et les lecteurs d'écran.
    const previous = useRef({ theme, page })
    useEffect(() => {
        const before = previous.current
        previous.current = { theme, page }
        if (before.theme !== theme || before.page === page) return
        resultsRef.current?.scrollIntoView({ block: 'start' })
        statusRef.current?.focus({ preventScroll: true })
    }, [theme, page])

    const status = [
        theme ? themeLabel(theme) : 'Tous les thèmes',
        `${items.length} image${items.length > 1 ? 's' : ''}`,
        total > 1 && `page ${page} sur ${total}`,
    ]
        .filter(Boolean)
        .join(' · ')

    return (
        <main id="contenu">
            <PageHeader
                title="Galerie"
                lead="L'action en images : combats, arts martiaux, cascades, pyrotechnie. Des plans tirés du showreel de Serge Crozon, classés par thème."
            />

            <section ref={resultsRef} aria-labelledby="galerie-titre" className="wrap py-16 lg:py-24">
                <h2 id="galerie-titre" className="sr-only">
                    Images
                </h2>

                <div role="group" aria-label="Filtrer par thème" className="flex flex-wrap gap-2">
                    {[{ id: null, label: 'Tout' }, ...GALLERY_THEMES].map((t) => {
                        const active = t.id === theme
                        return (
                            <button
                                key={t.id || 'tout'}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setParams(t.id ? { theme: t.id } : {})}
                                className={`inline-flex h-11 items-center gap-2 border px-4 text-[0.9375rem] font-medium transition-colors duration-150 ${
                                    active ? 'border-paper bg-paper text-ink' : 'border-line-strong text-paper hover:border-paper'
                                }`}
                            >
                                {t.label}
                                <span className={`tabular text-sm ${active ? 'text-mute-ink' : 'text-mute'}`}>
                                    {t.id ? COUNTS[t.id] : GALLERY.length}
                                </span>
                            </button>
                        )
                    })}
                </div>

                <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-4">
                    <p ref={statusRef} tabIndex={-1} aria-live="polite" className="text-sm font-medium text-paper focus:outline-none">
                        {status}
                    </p>
                    <p className="text-sm text-mute-soft">{GALLERY_CREDIT}</p>
                </div>

                {pageItems.length ? (
                    <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {pageItems.map((item, i) => (
                            <li key={item.id}>
                                <figure>
                                    <button
                                        type="button"
                                        onClick={() => setViewing(start + i)}
                                        className="group block w-full bg-ink-raised"
                                    >
                                        <span className="sr-only">Agrandir : </span>
                                        <img
                                            src={item.src}
                                            alt={item.alt}
                                            width="640"
                                            height="352"
                                            loading="lazy"
                                            decoding="async"
                                            className="aspect-video w-full object-cover transition-opacity duration-150 group-hover:opacity-80"
                                        />
                                    </button>
                                    <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
                                        <span className="text-base font-semibold text-paper">{item.title}</span>
                                        <span className="shrink-0 text-sm text-mute">{themeLabel(item.theme)}</span>
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-10 text-lg text-mute">Aucune image pour ce thème pour l'instant.</p>
                )}

                <Pagination page={page} total={total} to={(n) => ({ pathname, search: searchFor(theme, n) })} />
            </section>

            {viewing !== null && items[viewing] && (
                <Lightbox items={items} index={viewing} onIndex={setViewing} onClose={() => setViewing(null)} />
            )}
        </main>
    )
}

function Pagination({ page, total, to }) {
    if (total <= 1) return null

    const step = (target, label, icon, after) => {
        const content = (
            <>
                {!after && icon}
                <span className="sr-only sm:not-sr-only">{label}</span>
                {after && icon}
            </>
        )
        return target >= 1 && target <= total ? (
            <Link to={to(target)} className="link-arrow min-h-11 min-w-[2.75rem] justify-center text-paper hover:text-mute sm:justify-start">
                {content}
            </Link>
        ) : (
            <span aria-hidden="true" className="inline-flex min-h-11 min-w-[2.75rem] items-center justify-center gap-2 font-semibold text-mute-soft sm:justify-start">
                {content}
            </span>
        )
    }

    return (
        <nav aria-label="Pages de la galerie" className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-6">
            {step(page - 1, 'Précédente', <ArrowLeft className="h-4 w-4" />, false)}
            <ol className="flex items-center gap-2">
                {pageList(page, total).map((n) =>
                    typeof n === 'string' ? (
                        <li key={n} aria-hidden="true" className="px-1 text-mute">
                            …
                        </li>
                    ) : (
                        <li key={n}>
                            <Link
                                to={to(n)}
                                aria-label={`Page ${n}`}
                                aria-current={n === page ? 'page' : undefined}
                                className={`tabular grid h-11 min-w-[2.75rem] place-items-center border px-3 text-[0.9375rem] font-medium transition-colors duration-150 ${
                                    n === page ? 'border-paper bg-paper text-ink' : 'border-line-strong text-paper hover:border-paper'
                                }`}
                            >
                                {n}
                            </Link>
                        </li>
                    ),
                )}
            </ol>
            {step(page + 1, 'Suivante', <ArrowRight className="h-4 w-4" />, true)}
        </nav>
    )
}

// Visionneuse : <dialog> modal natif (focus piégé, Échap pour fermer). On parcourt tout le thème filtré,
// pas seulement la page affichée. Fermer passe toujours par dialog.close(), qui déclenche onClose.
function Lightbox({ items, index, onIndex, onClose }) {
    const ref = useRef(null)
    const item = items[index]
    const count = items.length

    useEffect(() => {
        const dialog = ref.current
        const opener = document.activeElement
        if (!dialog.open) dialog.showModal()
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = ''
            if (opener && opener.isConnected) opener.focus()
        }
    }, [])

    const close = () => ref.current.close()
    const go = (delta) => onIndex((index + delta + count) % count)

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowLeft') go(-1)
        else if (e.key === 'ArrowRight') go(1)
    }

    // Un clic hors de l'image et des commandes ferme la visionneuse.
    const handleClick = (e) => {
        if (e.target === e.currentTarget || e.target.hasAttribute('data-dismiss')) close()
    }

    return (
        <dialog
            ref={ref}
            aria-label="Visionneuse de la galerie"
            onClose={onClose}
            onKeyDown={handleKeyDown}
            onClick={handleClick}
            className="m-0 h-full max-h-full w-full max-w-full border-0 bg-ink p-0 text-paper backdrop:bg-ink"
        >
            <div data-dismiss className="flex h-full flex-col">
                <div data-dismiss className="wrap flex h-20 shrink-0 items-center justify-between lg:h-24">
                    <p className="tabular text-sm text-mute">
                        {index + 1} / {count}
                    </p>
                    <button
                        type="button"
                        onClick={close}
                        className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium text-paper transition-colors duration-150 hover:text-mute"
                    >
                        <Close />
                        Fermer
                    </button>
                </div>

                <div data-dismiss className="wrap flex min-h-0 flex-1 items-center justify-center pb-8">
                    <figure className="w-full max-w-[60rem]">
                        <img
                            key={item.id}
                            src={item.src}
                            alt={item.alt}
                            width="640"
                            height="352"
                            className="max-h-[calc(100svh-15rem)] w-full object-contain"
                        />
                        <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-x-8 gap-y-4 border-t border-line pt-3">
                            <div>
                                <p className="text-lg font-semibold text-paper">{item.title}</p>
                                <p className="mt-1 text-sm text-mute">
                                    {themeLabel(item.theme)} · {GALLERY_CREDIT}
                                </p>
                            </div>
                            {count > 1 && (
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => go(-1)}
                                        aria-label="Image précédente"
                                        className="grid h-11 w-11 place-items-center border border-line-strong text-paper transition-colors duration-150 hover:border-paper"
                                    >
                                        <ArrowLeft />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => go(1)}
                                        aria-label="Image suivante"
                                        className="grid h-11 w-11 place-items-center border border-line-strong text-paper transition-colors duration-150 hover:border-paper"
                                    >
                                        <ArrowRight />
                                    </button>
                                </div>
                            )}
                        </figcaption>
                    </figure>
                </div>

                <p className="sr-only" aria-live="polite">
                    Image {index + 1} sur {count} : {item.title}. {item.alt}
                </p>
            </div>
        </dialog>
    )
}
