// Informations légales du site (mentions légales et politique de confidentialité).
// À COMPLÉTER : chaque valeur null s'affiche « à compléter » sur le site tant qu'elle n'est pas renseignée.

export const LEGAL = {
    publisher: {
        name: "Ciné Action Festival",
        form: "Association régie par la loi du 1er juillet 1901",
        // À compléter : numéro et rue du siège social, tels que déclarés en préfecture.
        street: null,
        postcode: "91160",
        city: "Longjumeau",
        // À compléter : numéro RNA (commence par W), sur le récépissé de déclaration ou au Journal officiel.
        rna: null,
        // Facultatif : seulement si l'association a un numéro SIRET.
        siret: null,
        // À compléter : téléphone et e-mail de contact de l'association (le téléphone est obligatoire).
        phone: null,
        email: null,
    },
    // À compléter : prénom et nom de la directrice ou du directeur de la publication (en général la présidence de l'association).
    publicationDirector: null,
    // À compléter : prénom et nom du développeur du site.
    developer: null,
    host: {
        name: "OVH SAS",
        address: "2 rue Kellermann, 59100 Roubaix, France",
        phone: "1007",
        site: "https://www.ovhcloud.com",
        // À vérifier dans l'espace client OVH : pays du datacenter du VPS.
        dataLocation: "France",
    },
    // Date de la dernière modification des pages légales (AAAA-MM-JJ).
    updated: "2026-12-06",
};

export function publisherAddress() {
    const { street, postcode, city } = LEGAL.publisher;
    return street ? `${street}, ${postcode} ${city}` : null;
}

// Vrai tant qu'une information obligatoire manque.
export function legalIncomplete() {
    const { street, rna, phone, email } = LEGAL.publisher;
    return [street, rna, phone, email, LEGAL.publicationDirector].some((v) => !v);
}
