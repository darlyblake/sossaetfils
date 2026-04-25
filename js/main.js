/**
 * HÔTEL SOSSA & FILS - JAVASCRIPT PRINCIPAL
 * Fonctionnalités dynamiques et animations
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialisation
    initNavbar();
    initScrollAnimations();
    initMobileMenu();
    initSmoothScroll();
    initCounters();
});

/**
 * NAVBAR - Effet au scroll
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Ajout/Suppression de la classe scrolled
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Cacher/Montrer la navbar au scroll
        if (currentScroll > lastScroll && currentScroll > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });
}

/**
 * MENU MOBILE
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Fermer le menu au clic sur un lien
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * ANIMATIONS AU SCROLL
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    document.querySelectorAll('.card, .section-title, .feature-card, .fade-in').forEach(el => {
        observer.observe(el);
    });
}

/**
 * SCROLL DOUX
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * COMpteURS animés
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 1500;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

/**
 * MODAL - Détails chambre/service
 */
function openRoomModal(roomType, price, image, features) {
    const modal = document.getElementById('roomModal');
    if (!modal) return;

    // Mettre à jour le contenu
    document.getElementById('modalTitle').textContent = roomType;
    document.getElementById('modalPrice').textContent = price + ' FCFA / nuit';
    document.getElementById('modalImage').style.backgroundImage = `url('${image}')`;

    // Mettre à jour les features
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = features.map(f => `
        <div class="modal-feature">
            <i class="icon-check">✓</i>
            <span>${f}</span>
        </div>
    `).join('');

    // Mettre à jour le lien WhatsApp
    const whatsappBtn = document.getElementById('modalWhatsapp');
    const message = `Bonjour, je souhaite réserver une ${roomType} pour `;
    whatsappBtn.href = createWhatsappLink(message);

    // Afficher le modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRoomModal() {
    const modal = document.getElementById('roomModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Fermer le modal au clic sur l'overlay
document.addEventListener('click', (e) => {
    const modal = document.getElementById('roomModal');
    if (e.target === modal) {
        closeRoomModal();
    }
});

// Fermer avec la touche Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeRoomModal();
    }
});

/**
 * WHATSAPP - Création des liens de réservation
 */
function createWhatsappLink(message) {
    const phone = '24177201797'; // Numéro de l'hôtel sans le +
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phone}?text=${encodedMessage}`;
}

function bookRoom(roomType, price) {
    const message = `Bonjour Hôtel Sossa & Fils,\n\nJe souhaite réserver une chambre :\n• Type : ${roomType}\n• Tarif : ${price} FCFA/nuit\n\nPouvez-vous me confirmer la disponibilité ?\nMerci.`;
    window.open(createWhatsappLink(message), '_blank');
}

function bookService(serviceName, details = '') {
    const message = `Bonjour Hôtel Sossa & Fils,\n\nJe souhaite réserver/utiliser le service suivant :\n• Service : ${serviceName}\n${details ? '• Détails : ' + details + '\n' : ''}\nPouvez-vous me contacter pour plus d'informations ?\nMerci.`;
    window.open(createWhatsappLink(message), '_blank');
}

function sendContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = form.querySelector('[name="name"]').value;
    const phone = form.querySelector('[name="phone"]').value;
    const email = form.querySelector('[name="email"]').value;
    const message = form.querySelector('[name="message"]').value;

    const whatsappMessage = `Nouveau message depuis le site web Hôtel Sossa & Fils :\n\n• Nom : ${name}\n• Téléphone : ${phone}\n• Email : ${email}\n• Message : ${message}`;
    
    window.open(createWhatsappLink(whatsappMessage), '_blank');
}

/**
 * FORM VALIDATION
 */
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#e74c3c';
            
            // Animation shake
            input.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                input.style.animation = '';
            }, 500);
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    });

    return isValid;
}

// Animation shake CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-5px); }
        40%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

/**
 * LAZY LOADING IMAGES
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialiser le lazy loading
document.addEventListener('DOMContentLoaded', initLazyLoading);

/**
 * PARALLAX EFFECT
 */
function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = `${scrolled * 0.4}px`;
    });
}

// Désactivé par défaut sur mobile
if (window.innerWidth > 768) {
    document.addEventListener('DOMContentLoaded', initParallax);
}
