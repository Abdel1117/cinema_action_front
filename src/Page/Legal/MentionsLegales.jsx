import React from 'react'
import { Link } from 'react-router-dom'
import Provisional from '../../Components/Provisional'
import { useConsent } from '../../Components/Cookies/ConsentContext'
import { LEGAL, legalIncomplete } from '../../assets/Data/legal'
import LegalPage, { ContactEmail, PublisherAddress, Prose, Rows, linkClass } from './LegalPage'

export default function MentionsLegales() {
    const { openSettings } = useConsent()
    const { publisher, host } = LEGAL

    const sections = [
        {
            id: 'editeur',
            title: 'Éditeur du site',
            content: (
                <Rows
                    items={[
                        ['Dénomination', publisher.name],
                        ['Forme juridique', publisher.form],
                        ['Siège social', <PublisherAddress />],
                        ['Numéro RNA', publisher.rna],
                        ...(publisher.siret ? [['SIRET', publisher.siret]] : []),
                        [
                            'Téléphone',
                            publisher.phone && (
                                <a href={`tel:${publisher.phone.replace(/\s/g, '')}`} className={linkClass}>
                                    {publisher.phone}
                                </a>
                            ),
                        ],
                        ['E-mail', <ContactEmail />],
                        ['Direction de la publication', LEGAL.publicationDirector],
                    ]}
                />
            ),
        },
        {
            id: 'hebergement',
            title: 'Hébergement',
            content: (
                <Rows
                    items={[
                        ['Hébergeur', host.name],
                        ['Adresse', host.address],
                        ['Téléphone', host.phone],
                        [
                            'Site',
                            <a href={host.site} className={linkClass}>
                                {host.site.replace('https://', '')}
                            </a>,
                        ],
                    ]}
                />
            ),
        },
        {
            id: 'credits',
            title: 'Crédits',
            content: (
                <Rows
                    items={[
                        ['Conception et développement', LEGAL.developer],
                        ['Images et vidéos', 'Showreel de Serge Crozon'],
                        ['Typographies', 'Anton et Archivo, sous licence SIL Open Font License'],
                    ]}
                />
            ),
        },
        {
            id: 'propriete',
            title: 'Propriété intellectuelle',
            content: (
                <Prose>
                    <p>
                        Les textes, la mise en page et l'identité visuelle de ce site appartiennent à l'association{' '}
                        {publisher.name}, sauf mention contraire. Les images et les vidéos extraites du showreel restent la
                        propriété de Serge Crozon.
                    </p>
                    <p>
                        Leur reproduction, représentation ou adaptation, totale ou partielle, sans l'autorisation écrite de
                        leurs auteurs est interdite par le Code de la propriété intellectuelle.
                    </p>
                    <p>
                        Les films envoyés au concours restent la propriété de leurs auteurs. Les conditions de leur
                        diffusion par le festival sont fixées par le{' '}
                        <Link to="/participer" className={linkClass}>
                            règlement du concours
                        </Link>
                        .
                    </p>
                </Prose>
            ),
        },
        {
            id: 'responsabilite',
            title: 'Responsabilité',
            content: (
                <Prose>
                    <p>
                        L'association s'efforce de publier des informations exactes et à jour. Les dates, le règlement et
                        les informations signalées comme provisoires peuvent changer jusqu'à leur validation définitive.
                    </p>
                    <p>
                        Les liens vers d'autres sites sont donnés à titre d'information : l'association n'est pas
                        responsable de leur contenu.
                    </p>
                    <p>Ce site et ses mentions légales sont soumis au droit français.</p>
                </Prose>
            ),
        },
        {
            id: 'donnees',
            title: 'Données personnelles',
            content: (
                <Prose>
                    <p>
                        Les données que vous nous confiez, l'usage que nous en faisons et vos droits sont détaillés dans la{' '}
                        <Link to="/confidentialite" className={linkClass}>
                            politique de confidentialité
                        </Link>
                        .
                    </p>
                    <p>
                        Vous pouvez modifier vos choix sur les cookies à tout moment.{' '}
                        <button type="button" onClick={openSettings} className={`font-semibold ${linkClass}`}>
                            Gérer les cookies
                        </button>
                    </p>
                </Prose>
            ),
        },
    ]

    return (
        <LegalPage
            title="Mentions légales"
            lead="Qui publie ce site, qui l'héberge, et ce que vous pouvez faire de son contenu."
            note={
                <Provisional when={legalIncomplete()} className="mt-6">
                    Informations en cours de complétion par l'association.
                </Provisional>
            }
            sections={sections}
        />
    )
}
