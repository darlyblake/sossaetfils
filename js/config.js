/**
 * CONFIGURATION CENTRALE - Hôtel Sossa & Fils
 * Modifier ces valeurs pour mettre à jour tout le site automatiquement
 */

const HOTEL_CONFIG = {
    // Informations de base
    name: "Hôtel Sossa & Fils",
    alternateName: "Hotel SOSSA RAZEL",
    tagline: "Votre refuge de confort et d'élégance au cœur d'Owendo",

    // Contact
    phone: "+241 77 20 17 97",
    phoneRaw: "24177201797", // Pour WhatsApp (sans espaces ni +)
    email: "hotelsossa.razelowendo@gmail.com",

    // Adresse
    address: {
        street: "Razel",
        city: "Owendo",
        region: "Libreville",
        country: "Gabon",
        full: "Razel, Owendo, Libreville, Gabon"
    },

    // Coordonnées GPS
    coordinates: {
        lat: "0.2925",
        lng: "9.5028",
        plusCode: "8FMJ+7JM Libreville"
    },

    // Horaires
    openingHours: "24h/24, 7j/7",

    // Réseaux sociaux
    social: {
        facebook: "https://facebook.com/p/Hotel-SOSSA-RAZEL-61573201355454/",
        whatsapp: "https://wa.me/24177201797"
    },

    // Tarifs (FCFA)
    pricing: {
        standard: "35 000",
        twin: "45 000",
        confort: "50 000",
        familiale: "65 000",
        suite: "75 000"
    },

    // URLs du site
    urls: {
        base: "https://hotel-sossa-owendo.netlify.app",
        maps: "https://www.google.com/maps?q=0.2925,9.5028"
    }
};

// Fonction utilitaire pour générer les liens WhatsApp avec message
function getWhatsappLink(message = '') {
    const baseUrl = `https://wa.me/${HOTEL_CONFIG.phoneRaw}`;
    if (message) {
        return `${baseUrl}?text=${encodeURIComponent(message)}`;
    }
    return baseUrl;
}

// Fonction pour remplacer automatiquement les contacts dans tout le site
function replaceContactInfo() {
    // Remplacer les numéros de téléphone
    document.querySelectorAll('[data-contact="phone"]').forEach(el => {
        el.textContent = HOTEL_CONFIG.phone;
        if (el.tagName === 'A') {
            el.href = `tel:${HOTEL_CONFIG.phone.replace(/\s/g, '')}`;
        }
    });

    // Remplacer les emails
    document.querySelectorAll('[data-contact="email"]').forEach(el => {
        el.textContent = HOTEL_CONFIG.email;
        if (el.tagName === 'A') {
            el.href = `mailto:${HOTEL_CONFIG.email}`;
        }
    });

    // Remplacer l'adresse
    document.querySelectorAll('[data-contact="address"]').forEach(el => {
        el.textContent = HOTEL_CONFIG.address.full;
    });

    // Remplacer les liens WhatsApp
    document.querySelectorAll('[data-contact="whatsapp"]').forEach(el => {
        const message = el.getAttribute('data-message') || '';
        el.href = getWhatsappLink(message);
    });

    // Remplacer les liens Facebook
    document.querySelectorAll('[data-contact="facebook"]').forEach(el => {
        el.href = HOTEL_CONFIG.social.facebook;
    });

    // Mise à jour automatique des liens WhatsApp qui contiennent le numéro en dur
    document.querySelectorAll('a[href*="wa.me/24177201797"]').forEach(el => {
        el.href = el.href.replace('24177201797', HOTEL_CONFIG.phoneRaw);
    });

    // Mise à jour des liens tel: avec le numéro en dur
    document.querySelectorAll('a[href^="tel:+24177201797"]').forEach(el => {
        el.href = `tel:${HOTEL_CONFIG.phone.replace(/\s/g, '')}`;
    });

    // Mise à jour des liens mailto: avec l'email en dur
    document.querySelectorAll('a[href^="mailto:hotelsossa.razelowendo@gmail.com"]').forEach(el => {
        el.href = `mailto:${HOTEL_CONFIG.email}`;
    });
}

// Initialiser au chargement de la page
document.addEventListener('DOMContentLoaded', replaceContactInfo);

// Exporter pour utilisation dans d'autres scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { HOTEL_CONFIG, getWhatsappLink, replaceContactInfo };
}
