import React, { useEffect, useRef, useState } from 'react'
import { FILE_CHECK } from '../../assets/Data/rules'
import { FESTIVAL } from '../../assets/Data/festival'
import { KIT, kitHref } from '../../assets/Data/kit'
import { formatDuration } from '../../utils/date'
import { Check, Close, Minus } from '../Icons'

// Vérificateur de film : le navigateur lit la durée et la définition du fichier choisi, sans rien envoyer.
// Le codec, la cadence et le son ne sont pas lisibles ici : la check-list technique prend le relais.

const CHECKLIST = KIT.find((doc) => doc.id === 'checklist')
const READ_TIMEOUT = 20000

const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
function fileSize(bytes) {
    if (bytes >= 1e9) return `${number.format(bytes / 1e9)} Go`
    if (bytes >= 1e6) return `${number.format(bytes / 1e6)} Mo`
    return `${number.format(Math.max(1, bytes / 1e3))} Ko`
}

const extension = (name) => (name.includes('.') ? name.split('.').pop().toLowerCase() : '')

function ratioLabel(width, height) {
    const ratio = width / height
    const known = [
        [16 / 9, '16:9'],
        [2.39, '2,39:1'],
        [1.85, '1,85:1'],
        [4 / 3, '4:3'],
        [9 / 16, '9:16, vertical'],
        [1, '1:1, carré'],
    ]
    const match = known.find(([value]) => Math.abs(ratio - value) < 0.02)
    return match ? match[1] : `${number.format(ratio)}:1`
}

// Lit les métadonnées de la vidéo dans un élément <video> hors de la page, puis libère le fichier.
function readVideo(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file)
        const video = document.createElement('video')
        let timer
        const finish = (callback, value) => {
            clearTimeout(timer)
            video.onloadedmetadata = null
            video.onerror = null
            video.removeAttribute('src')
            video.load()
            URL.revokeObjectURL(url)
            callback(value)
        }
        timer = setTimeout(() => finish(reject, new Error('timeout')), READ_TIMEOUT)
        video.onloadedmetadata = () =>
            finish(resolve, { duration: video.duration, width: video.videoWidth, height: video.videoHeight })
        video.onerror = () => finish(reject, new Error('unreadable'))
        video.preload = 'metadata'
        video.muted = true
        video.src = url
    })
}

function evaluate(file, meta) {
    const ext = extension(file.name)
    const rows = [
        {
            term: 'Fichier',
            value: ext ? ext.toUpperCase() : 'Sans extension',
            status: FILE_CHECK.extensions.includes(ext) ? 'ok' : 'fix',
            detail: FILE_CHECK.extensions.includes(ext) ? null : 'Le film doit être livré en MP4 ou en MOV.',
        },
    ]
    if (!meta) return rows

    const { duration, width, height } = meta
    if (Number.isFinite(duration) && duration > 0) {
        const tooLong = duration > FILE_CHECK.maxSeconds + FILE_CHECK.toleranceSeconds
        rows.unshift({
            term: 'Durée',
            value: formatDuration(duration),
            status: tooLong ? 'fix' : 'ok',
            detail: tooLong
                ? `Le maximum est de ${FESTIVAL.filmDuration}, génériques compris : il faut couper ${formatDuration(duration - FILE_CHECK.maxSeconds)}.`
                : `${FESTIVAL.filmDuration} maximum, génériques compris.`,
        })
    } else {
        rows.unshift({
            term: 'Durée',
            value: 'Illisible',
            status: 'check',
            detail: "Le fichier n'annonce pas sa durée : vérifiez-la dans votre logiciel de montage.",
        })
    }

    const bigEnough = width >= FILE_CHECK.minWidth && height >= FILE_CHECK.minHeight
    rows.splice(1, 0, {
        term: 'Définition',
        value: `${width} × ${height}`,
        status: bigEnough ? 'ok' : 'fix',
        detail: bigEnough ? '1920 × 1080 minimum, 4K accepté.' : 'Le minimum est de 1920 × 1080. Exportez le film dans une définition supérieure.',
    })

    const wide = Math.abs(width / height - FILE_CHECK.aspect) < 0.02
    rows.splice(2, 0, {
        term: 'Format',
        value: ratioLabel(width, height),
        status: wide ? 'ok' : 'fix',
        detail: wide
            ? 'Un film en 2,39:1 est accepté en 16:9 avec des bandes noires.'
            : 'Le film doit être en 16:9. Pour un film en 2,39:1, exportez-le en 16:9 avec des bandes noires.',
    })
    return rows
}

const STATUS = {
    ok: { label: 'Conforme', icon: Check, className: 'text-paper' },
    fix: { label: 'À corriger', icon: Close, className: 'text-signal-text' },
    check: { label: 'À vérifier', icon: Minus, className: 'text-mute' },
}

function Status({ status }) {
    const { label, icon: Icon, className } = STATUS[status]
    return (
        <span className={`inline-flex items-center gap-2 text-base font-semibold ${className}`}>
            <Icon className="h-4 w-4 shrink-0" />
            {label}
        </span>
    )
}

export default function FilmCheck() {
    const [state, setState] = useState({ step: 'idle' }) // idle | reading | done
    const [dragging, setDragging] = useState(false)
    const inputRef = useRef(null)
    const resultRef = useRef(null)
    const current = useRef(0)

    // Le résultat prend le focus : au clavier comme au lecteur d'écran, on arrive directement sur le verdict.
    useEffect(() => {
        if (state.step === 'done') resultRef.current?.focus()
    }, [state])

    const check = async (file) => {
        if (!file) return
        const token = (current.current += 1)
        if (file.type && !file.type.startsWith('video/') && !FILE_CHECK.extensions.includes(extension(file.name))) {
            setState({ step: 'done', file, error: 'not-video' })
            return
        }
        setState({ step: 'reading', file })
        try {
            const meta = await readVideo(file)
            if (token !== current.current) return
            setState(meta.width && meta.height ? { step: 'done', file, meta } : { step: 'done', file, error: 'no-image' })
        } catch {
            if (token !== current.current) return
            setState({ step: 'done', file, error: 'unreadable' })
        }
    }

    const onDrop = (e) => {
        e.preventDefault()
        setDragging(false)
        check(e.dataTransfer.files[0])
    }

    const picker = (label) => (
        <>
            <input
                ref={inputRef}
                id="film-file"
                type="file"
                accept="video/*,.mp4,.mov"
                className="peer sr-only"
                onChange={(e) => {
                    check(e.target.files[0])
                    e.target.value = ''
                }}
            />
            <label
                htmlFor="film-file"
                className="btn-outline cursor-pointer peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-paper"
            >
                {label}
            </label>
        </>
    )

    if (state.step !== 'done') {
        return (
            <div
                onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={`border bg-ink-raised p-8 transition-colors duration-150 lg:p-12 ${dragging ? 'border-paper' : 'border-line-strong'}`}
            >
                {state.step === 'reading' ? (
                    <p role="status" className="text-lg text-paper">
                        Lecture de <span className="font-semibold">{state.file.name}</span>…
                    </p>
                ) : (
                    <>
                        <p className="text-xl font-semibold text-paper">
                            <span className="[@media(pointer:fine)]:hidden">Choisissez le fichier de votre film.</span>
                            <span className="hidden [@media(pointer:fine)]:inline">
                                Glissez le fichier de votre film ici, ou choisissez-le.
                            </span>
                        </p>
                        <p className="mt-2 max-w-prose text-base leading-relaxed text-mute">
                            Il n'est pas envoyé : la vérification se fait dans votre navigateur.
                        </p>
                        <div className="mt-8">{picker('Choisir un fichier vidéo')}</div>
                    </>
                )}
            </div>
        )
    }

    const { file, meta, error } = state
    const rows = error === 'not-video' ? [] : evaluate(file, meta)
    const toFix = rows.filter((r) => r.status === 'fix').length
    const passed = !error && toFix === 0 && rows.every((r) => r.status === 'ok')

    let verdict
    if (error === 'not-video') verdict = "Ce fichier n'est pas une vidéo."
    else if (error === 'no-image') verdict = "Ce fichier ne contient pas d'image."
    else if (error) verdict = 'Votre navigateur ne sait pas lire ce fichier.'
    else if (passed) verdict = 'Votre fichier respecte la durée, la définition et le format.'
    else if (toFix) verdict = toFix === 1 ? "Un point à corriger avant l'envoi." : `${toFix} points à corriger avant l'envoi.`
    else verdict = 'Un point reste à vérifier.'

    return (
        <div>
            <div ref={resultRef} tabIndex={-1} role="status" className="flex items-start gap-4 focus:outline-none">
                {passed && (
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center bg-signal text-white">
                        <Check />
                    </span>
                )}
                <div>
                    <p className="text-2xl font-semibold leading-snug text-paper">{verdict}</p>
                    <p className="mt-1 break-all text-sm text-mute">
                        {file.name} · {fileSize(file.size)}
                    </p>
                </div>
            </div>

            {error && error !== 'not-video' && (
                <p className="mt-6 max-w-prose text-lg leading-relaxed text-mute">
                    {error === 'unreadable'
                        ? "C'est souvent le cas du ProRes, que seuls certains navigateurs décodent. Vérifiez la durée et la définition dans votre logiciel de montage, ou exportez une copie en H.264 pour la vérifier ici."
                        : 'Choisissez le fichier vidéo de votre film, et non sa piste son.'}
                </p>
            )}
            {error === 'not-video' && (
                <p className="mt-6 max-w-prose text-lg leading-relaxed text-mute">Choisissez le fichier MP4 ou MOV de votre film.</p>
            )}

            {rows.length > 0 && (
                <dl className="mt-8 border-t border-line">
                    {rows.map((row) => (
                        <div key={row.term} className="grid gap-2 border-b border-line py-6 sm:grid-cols-8 sm:gap-8">
                            <dt className="text-lg font-semibold text-paper sm:col-span-2">{row.term}</dt>
                            <dd className="sm:col-span-4">
                                <span className="tabular text-lg text-paper">{row.value}</span>
                                {row.detail && <span className="mt-1 block text-base leading-relaxed text-mute">{row.detail}</span>}
                            </dd>
                            <dd className="sm:col-span-2 sm:text-right">
                                <Status status={row.status} />
                            </dd>
                        </div>
                    ))}
                </dl>
            )}

            <p className="mt-8 max-w-prose text-base leading-relaxed text-mute">
                Le codec, la cadence, le son et les sous-titres ne se lisent pas dans le navigateur. Vérifiez-les avec la{' '}
                <a href={kitHref(CHECKLIST)} className="text-paper underline hover:text-mute">
                    check-list technique (PDF)
                </a>
                .
            </p>

            <div className="mt-8">{picker('Vérifier un autre fichier')}</div>
        </div>
    )
}
