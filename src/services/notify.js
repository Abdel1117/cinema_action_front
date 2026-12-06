// Alerte « ouverture des inscriptions » : enregistre une adresse e-mail à prévenir.
//
// Le backend n'existe pas encore. Une fois l'API en ligne, définir REACT_APP_API_URL (voir .env.example).
// Contrat attendu :
//   POST {REACT_APP_API_URL}/alerts/registration-opening
//   corps JSON : { "email": "nom@exemple.fr", "website": "" }
//   « website » est un champ piège invisible : s'il est rempli, c'est un robot, l'API répond 2xx sans rien enregistrer.
//   Réponse 2xx (ou 409 si l'adresse est déjà inscrite) = succès.
//
// Sans API configurée : en développement l'envoi est simulé ; en production le formulaire est masqué,
// pour ne jamais annoncer « c'est noté » sans avoir rien enregistré.

const API_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '')
const SIMULATED = !API_URL && process.env.NODE_ENV !== 'production'

export const notifyAvailable = Boolean(API_URL) || SIMULATED

export async function subscribeToOpening({ email, website = '' }) {
    if (SIMULATED) {
        console.info('[alerte inscriptions] API non configurée, envoi simulé pour', email)
        await new Promise((resolve) => setTimeout(resolve, 600))
        return
    }

    const res = await fetch(`${API_URL}/alerts/registration-opening`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website }),
    })
    if (!res.ok && res.status !== 409) throw new Error(`Alerte inscriptions : HTTP ${res.status}`)
}
