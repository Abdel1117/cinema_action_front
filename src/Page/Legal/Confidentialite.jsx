import React from 'react'
import { Link } from 'react-router-dom'
import Provisional from '../../Components/Provisional'
import { useConsent } from '../../Components/Cookies/ConsentContext'
import { FESTIVAL } from '../../assets/Data/festival'
import { LEGAL, legalIncomplete } from '../../assets/Data/legal'
import LegalPage, { ContactEmail, PublisherAddress, Prose, Rows, linkClass } from './LegalPage'

// PROVISOIRE : les durées de conservation et les destinataires sont une base de travail, à valider par l'association
// et à mettre en œuvre dans le backend (suppression des comptes inactifs, de la liste d'alerte après envoi).

export default function Confidentialite() {
    const { openSettings } = useConsent()

    const sections = [
        {
            id: 'responsable',
            title: 'Responsable',
            content: (
                <Rows
                    items={[
                        ['Responsable du traitement', `Association ${LEGAL.publisher.name}`],
                        ['Siège social', <PublisherAddress />],
                        ['Contact', <ContactEmail />],
                    ]}
                />
            ),
        },
        {
            id: 'alerte',
            title: "Alerte d'ouverture",
            content: (
                <Rows
                    items={[
                        ['Données', 'Votre adresse e-mail.'],
                        ['Utilisation', "Vous envoyer un e-mail le jour de l'ouverture des inscriptions au concours. Rien d'autre."],
                        ['Base légale', 'Votre consentement, que vous pouvez retirer à tout moment.'],
                        ['Conservation', "Jusqu'à l'envoi de cet e-mail, puis l'adresse est supprimée. Vous pouvez en demander la suppression avant."],
                    ]}
                />
            ),
        },
        {
            id: 'compte',
            title: 'Compte et participation',
            content: (
                <>
                    <Rows
                        items={[
                            [
                                'Données',
                                "Identité (nom, prénom, pseudo, genre, date de naissance), coordonnées (e-mail, téléphone, adresse postale), structure ou association si vous en indiquez une, photo de profil, liens de portfolio et mot de passe, jamais conservé en clair. Puis le film envoyé et ses informations : titre, sous-titres, équipe.",
                            ],
                            [
                                'Utilisation',
                                'Gérer votre compte, examiner votre film, vous contacter au sujet de votre participation, organiser la projection et la remise des prix.',
                            ],
                            ['Base légale', "L'exécution du règlement du concours, que vous acceptez en vous inscrivant."],
                            [
                                'Conservation',
                                "Tant que votre compte est actif. Il est supprimé après trois ans sans connexion, ou plus tôt à votre demande. Le titre, l'équipe et le palmarès des films finalistes peuvent être conservés dans les archives du festival.",
                            ],
                            [
                                'Connexion avec Google',
                                'Si vous choisissez « Continuer avec Google », Google nous transmet votre nom, votre adresse e-mail et votre photo de profil.',
                            ],
                        ]}
                    />
                    <Prose>
                        <p>
                            Les candidates et candidats mineurs s'inscrivent avec l'accord d'un parent ou d'un représentant
                            légal, comme le prévoit le{' '}
                            <Link to="/participer" className={linkClass}>
                                règlement du concours
                            </Link>
                            .
                        </p>
                    </Prose>
                </>
            ),
        },
        {
            id: 'cookies',
            title: 'Cookies',
            content: (
                <>
                    <Prose>
                        <p>Le site n'utilise ni cookies publicitaires ni mesure d'audience.</p>
                    </Prose>
                    <div className="mt-8 border-t border-line">
                        <Rows
                            items={[
                                [
                                    'Vos choix sur les cookies',
                                    "Enregistrés dans votre navigateur pendant six mois. Strictement nécessaires au fonctionnement du site, ils ne demandent pas votre consentement.",
                                ],
                                [
                                    'Vidéos YouTube',
                                    'Chargées seulement si vous les autorisez. Google peut alors déposer des cookies et recevoir des données sur votre navigation, y compris aux États-Unis.',
                                ],
                                [
                                    'Carte OpenStreetMap',
                                    "Chargée seulement si vous cliquez sur « Afficher la carte », sur la page Programme. La fondation OpenStreetMap, au Royaume-Uni, reçoit alors votre adresse IP, comme pour toute page web consultée.",
                                ],
                                [
                                    'Consultation hors connexion',
                                    "Le site enregistre ses propres pages et fichiers dans votre navigateur pour rester consultable sans réseau. Aucune donnée personnelle n'y est conservée.",
                                ],
                            ]}
                        />
                    </div>
                    <button type="button" onClick={openSettings} className="btn-outline mt-10">
                        Gérer mes choix
                    </button>
                </>
            ),
        },
        {
            id: 'acces',
            title: 'Qui y a accès',
            content: (
                <Prose>
                    <p>
                        Vos données sont réservées aux membres de l'association chargés de l'organisation du concours et,
                        pour les films et leurs équipes, au jury. Elles ne sont ni vendues ni louées.
                    </p>
                    <p>
                        Le site et ses données sont hébergés en {LEGAL.host.dataLocation} par {LEGAL.host.name}, qui agit
                        pour le compte de l'association.
                    </p>
                </Prose>
            ),
        },
        {
            id: 'droits',
            title: 'Vos droits',
            content: (
                <Prose>
                    <p>
                        Vous pouvez à tout moment accéder à vos données, les faire corriger ou supprimer, vous opposer à
                        leur utilisation ou en demander la limitation, récupérer celles que vous nous avez fournies et
                        retirer votre consentement. Vous pouvez aussi donner des directives sur le sort de vos données
                        après votre décès.
                    </p>
                    <p>
                        Pour cela, écrivez-nous : <ContactEmail />. Nous vous répondons dans un délai d'un mois.
                    </p>
                    <p>
                        Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la{' '}
                        <a href="https://www.cnil.fr" className={linkClass}>
                            CNIL
                        </a>
                        .
                    </p>
                </Prose>
            ),
        },
    ]

    return (
        <LegalPage
            title="Confidentialité"
            lead="Les données que nous recueillons, pourquoi, combien de temps nous les gardons, et comment exercer vos droits."
            note={
                <Provisional when={FESTIVAL.provisional || legalIncomplete()} className="mt-6">
                    Politique provisoire, complétée à l'ouverture de l'espace candidat.
                </Provisional>
            }
            sections={sections}
        />
    )
}
