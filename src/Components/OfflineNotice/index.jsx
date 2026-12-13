import React, { useEffect, useState } from 'react'

// Hors connexion, le service worker sert la dernière version enregistrée du site : un bandeau en bas d'écran le dit.
export default function OfflineNotice() {
    const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && navigator.onLine === false)

    useEffect(() => {
        const update = () => setOffline(!navigator.onLine)
        window.addEventListener('online', update)
        window.addEventListener('offline', update)
        return () => {
            window.removeEventListener('online', update)
            window.removeEventListener('offline', update)
        }
    }, [])

    return (
        <div role="status" className={offline ? 'fixed inset-x-0 bottom-0 z-40 border-t border-line-strong bg-ink-raised' : 'sr-only'}>
            {offline && (
                <p className="wrap py-3 text-sm text-paper">
                    Vous êtes hors connexion. Vous consultez la dernière version enregistrée du site.
                </p>
            )}
        </div>
    )
}
