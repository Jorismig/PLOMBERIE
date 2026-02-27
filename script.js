// ===== GESTION DU HEADER SCROLL =====
const header = document.querySelector(".header");

if (header) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// ===== FERMETURE DU MENU MOBILE AU CLIC SUR UN LIEN =====
// Le menu fonctionne en CSS pur via la checkbox #menu-toggle.
// Ce script ferme le menu quand on clique sur un lien nav (UX améliorée).
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const menuToggle = document.getElementById("menu-toggle");
        if (menuToggle) menuToggle.checked = false;
    });
});

// ===== ANIMATION REVEAL AU SCROLL =====
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("visible");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Déclencher une fois au chargement

// ===== HERO VIDEO SLIDER (index.html) =====
const videos = document.querySelectorAll(".hero-video");
if (videos.length > 0) {
    let index = 0;
    videos[0].classList.add("active");

    setInterval(() => {
        videos[index].classList.remove("active");
        index = (index + 1) % videos.length;
        videos[index].classList.add("active");
    }, 7000);
}

// ===== HERO IMAGE SLIDER (services.html) =====
const slides = document.querySelectorAll(".slide");
if (slides.length > 0) {
    let slideIndex = 0;
    slides[0].classList.add("active");

    setInterval(() => {
        slides[slideIndex].classList.remove("active");
        slideIndex = (slideIndex + 1) % slides.length;
        slides[slideIndex].classList.add("active");
    }, 5000);
}

// ===== FORMULAIRE WHATSAPP (contact.html) =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name    = document.getElementById("name")?.value.trim()    || "";
        const phone   = document.getElementById("phone")?.value.trim()   || "";
        const subject = document.getElementById("subject")?.value.trim() || "";
        const message = document.getElementById("message")?.value.trim() || "";

        if (!name || !phone || !message) {
            alert("Veuillez remplir tous les champs obligatoires (*)");
            return;
        }

        if (phone.length < 8) {
            alert("Veuillez entrer un numéro de téléphone valide");
            return;
        }

        let whatsappMessage = `*Nouveau message de ${name}*%0A%0A`;
        whatsappMessage += `*Téléphone:* ${phone}%0A`;
        if (subject) whatsappMessage += `*Sujet:* ${subject}%0A`;
        whatsappMessage += `%0A*Message:*%0A${message}`;

        const shopPhoneNumber = "22997183145";
        const whatsappUrl = `https://wa.me/${shopPhoneNumber}?text=${whatsappMessage}`;
        window.open(whatsappUrl, "_blank");
    });
}

// ===== STATS ANIMÉES =====
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute("data-target"));
        if (!target) return;

        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + "+";
                clearInterval(timer);
            } else {
                stat.textContent = Math.ceil(current) + "+";
            }
        }, 30);
    });
}

window.addEventListener("scroll", function() {
    const statsSection = document.querySelector(".hero-stats");
    if (statsSection && !statsAnimated) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            animateStats();
            statsAnimated = true;
        }
    }
});

// ===== BOUTON WHATSAPP FLOTTANT =====
const floatingWhatsapp = document.querySelector(".floating-whatsapp");
if (floatingWhatsapp) {
    setInterval(() => {
        floatingWhatsapp.classList.add("pulse");
        setTimeout(() => {
            floatingWhatsapp.classList.remove("pulse");
        }, 1000);
    }, 5000);
}

// ===== LIEN ACTIF DANS LE MENU =====
function setActiveNavLink() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach(link => {
        const linkHref = link.getAttribute("href");
        if (linkHref === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}
setActiveNavLink();

// ===== SCROLL DOUX POUR LES ANCRES =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});


// ===== BOUTON RETOUR EN HAUT =====
const backToTop = document.getElementById('backToTop');

if (backToTop) {
    console.log("Bouton trouvé !"); // Pour vérifier dans la console
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
            console.log("Afficher bouton"); // Vérification
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
} else {
    console.log("Bouton NON trouvé !");
}