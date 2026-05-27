// ===============================
// SCROLL ANIMATION CONTROLLER
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".animate, .animate-left, .animate-right, .animate-zoom"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach(el => observer.observe(el));
});

// =========================
// SCROLL ANIMATIONS
// =========================
const animatedEls = document.querySelectorAll(
    '.animate, .animate-left, .animate-right, .animate-zoom'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.15 });

animatedEls.forEach(el => observer.observe(el));


// =========================
// ACTIVE NAV LINK ON SCROLL
// =========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

function setActiveLink() {
    const navbarHeight = document.getElementById('navbar').offsetHeight;
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 10;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        // match href like "#home" against currentSection "home"
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Run on scroll and on page load
window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);


// =========================
// CLOSE MOBILE MENU ON LINK CLICK
// =========================
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.getElementById('navbarScroll');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) bsCollapse.hide();
        }
    });
});
