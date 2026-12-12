import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, Close, Plus } from '../Icons'
import {
    PORTFOLIO_MAX,
    createLink,
    linkFieldName,
    normalizeUrl,
    parsePortfolioUrl,
    platformOf,
} from '../../utils/portfolio'

// Liste de liens du portfolio. `links` vient du parent ([{ id, url }]), qui le valide avec validatePortfolio ;
// `onEdit(id)` lui permet d'effacer l'erreur d'une ligne modifiée ou retirée.
export default function PortfolioField({ links, setLinks, errors = {}, onEdit }) {
    const inputs = useRef(new Map())
    const focusAfterRender = useRef(null)

    useEffect(() => {
        if (focusAfterRender.current === null) return
        inputs.current.get(focusAfterRender.current)?.focus()
        focusAfterRender.current = null
    }, [links])

    const edit = (id, url) => {
        setLinks((all) => all.map((link) => (link.id === id ? { ...link, url } : link)))
        onEdit(id)
    }

    // « vimeo.com/123 » devient « https://vimeo.com/123 » en quittant le champ, si l'adresse est valide.
    const tidy = (id) => {
        setLinks((all) =>
            all.map((link) => (link.id === id && parsePortfolioUrl(link.url) ? { ...link, url: normalizeUrl(link.url) } : link)),
        )
    }

    const add = () => {
        const link = createLink()
        focusAfterRender.current = link.id
        setLinks((all) => [...all, link])
    }

    const remove = (index) => {
        const { id } = links[index]
        focusAfterRender.current = (links[index - 1] || links[index + 1]).id
        setLinks((all) => all.filter((link) => link.id !== id))
        onEdit(id)
    }

    return (
        <div role="group" aria-labelledby="portfolio-label" aria-describedby="portfolio-hint">
            <p className="field-label" id="portfolio-label">
                Portfolio <span className="ml-2 font-normal text-mute">facultatif</span>
            </p>
            <p id="portfolio-hint" className="mb-4 max-w-prose text-sm text-mute">
                Montrez votre travail : showreel, films, site personnel, page IMDb… Jusqu'à {PORTFOLIO_MAX} liens.
            </p>

            <ul className="space-y-4">
                {links.map((link, index) => {
                    const name = linkFieldName(link.id)
                    const error = errors[name]
                    const url = !error && parsePortfolioUrl(link.url)
                    return (
                        <li key={link.id}>
                            <div className="flex gap-3">
                                <input
                                    ref={(el) => {
                                        if (el) inputs.current.set(link.id, el)
                                        else inputs.current.delete(link.id)
                                    }}
                                    id={name}
                                    name={name}
                                    type="url"
                                    className="field"
                                    value={link.url}
                                    placeholder="https://vimeo.com/…"
                                    autoComplete="url"
                                    spellCheck={false}
                                    aria-label={`Lien ${index + 1} du portfolio`}
                                    aria-invalid={error ? 'true' : undefined}
                                    aria-describedby={error ? `${name}-error` : undefined}
                                    onChange={(e) => edit(link.id, e.target.value)}
                                    onBlur={() => tidy(link.id)}
                                />
                                {links.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => remove(index)}
                                        aria-label={`Retirer le lien ${index + 1}`}
                                        className="grid w-[3.25rem] shrink-0 place-items-center border border-line-strong text-mute transition-colors duration-150 hover:border-paper hover:text-paper"
                                    >
                                        <Close className="h-5 w-5" />
                                    </button>
                                )}
                            </div>
                            {error ? (
                                <p id={`${name}-error`} className="field-error">
                                    {error}
                                </p>
                            ) : (
                                url && (
                                    <p className="field-hint">
                                        <a
                                            href={url.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="link-arrow font-medium text-mute hover:text-paper"
                                        >
                                            {platformOf(url)}
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                            <span className="sr-only"> : vérifier le lien, dans un nouvel onglet</span>
                                        </a>
                                    </p>
                                )
                            )}
                        </li>
                    )
                })}
            </ul>

            {links.length < PORTFOLIO_MAX ? (
                <button type="button" onClick={add} className="btn-outline mt-4 px-5 py-3 text-sm">
                    <Plus className="h-4 w-4" />
                    Ajouter un lien
                </button>
            ) : (
                <p className="mt-4 text-sm text-mute">Vous avez atteint le maximum de {PORTFOLIO_MAX} liens.</p>
            )}
        </div>
    )
}
