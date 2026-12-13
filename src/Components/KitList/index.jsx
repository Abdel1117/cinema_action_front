import React from 'react'
import { KIT, kitHref } from '../../assets/Data/kit'
import { Download } from '../Icons'

// Les documents du kit du candidat, produits en PDF au build (voir src/assets/Data/kit.js).
export default function KitList() {
    return (
        <ul className="border-t border-line">
            {KIT.map((doc) => (
                <li key={doc.id} className="border-b border-line">
                    <a
                        href={kitHref(doc)}
                        className="group grid gap-2 py-6 transition-colors duration-150 hover:text-mute sm:grid-cols-12 sm:items-baseline sm:gap-8 lg:py-8"
                    >
                        <span className="text-xl font-semibold text-paper transition-colors duration-150 group-hover:text-mute sm:col-span-5 lg:text-2xl">
                            {doc.title}
                        </span>
                        <span className="max-w-prose text-base leading-relaxed text-mute sm:col-span-5">{doc.summary}</span>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-paper sm:col-span-2 sm:justify-end">
                            PDF
                            <Download className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    )
}
