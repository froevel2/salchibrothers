/* ==========================================================================
   Salchibrothers Landing Page Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navToggleIcon = navToggle.querySelector('i');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Cambiar icono entre Hamburguesa y Cerrar (X)
            if (navMenu.classList.contains('open')) {
                navToggleIcon.className = 'bx bx-x';
            } else {
                navToggleIcon.className = 'bx bx-menu-alt-right';
            }
        });
    }

    // Cerrar menú al hacer clic en un enlace de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navToggleIcon.className = 'bx bx-menu-alt-right';
            }
        });
    });

    // Cerrar menú al hacer clic fuera del menú
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('open');
            navToggleIcon.className = 'bx bx-menu-alt-right';
        }
    });

    // 2. Sticky Header
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 3. Active Nav Link on Scroll (Scroll Spy)
    const sections = document.querySelectorAll('section[id], header[id]');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 160; // Offset del header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        // Si estamos arriba del todo, activar el Inicio
        if (window.scrollY < 100) {
            currentSectionId = '';
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === '#' && currentSectionId === '') {
                link.classList.add('active');
            } else if (href === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    // Inyectar estilos CSS de Reveal dinámicamente para no ensuciar el archivo style.css
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .reveal-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-item.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-left {
            opacity: 0;
            transform: translateX(-40px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-left.revealed {
            opacity: 1;
            transform: translateX(0);
        }
        .reveal-right {
            opacity: 0;
            transform: translateX(40px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-right.revealed {
            opacity: 1;
            transform: translateX(0);
        }
    `;
    document.head.appendChild(animationStyle);

    // Configurar elementos para revelar
    // Hero Content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('reveal-left');
        setTimeout(() => heroContent.classList.add('revealed'), 100);
    }
    
    const heroImage = document.querySelector('.hero-image-area');
    if (heroImage) {
        heroImage.classList.add('reveal-right');
        setTimeout(() => heroImage.classList.add('revealed'), 300);
    }

    // Preparar elementos de secciones
    const headers = document.querySelectorAll('.section-header');
    headers.forEach(h => h.classList.add('reveal-item'));

    const specialtyImage = document.querySelector('.specialty-image-card');
    if (specialtyImage) specialtyImage.classList.add('reveal-left');

    const specialtyInfo = document.querySelector('.specialty-info-card');
    if (specialtyInfo) specialtyInfo.classList.add('reveal-right');

    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach((card, index) => {
        card.classList.add('reveal-item');
        // Agregar un retraso escalonado
        const delayClass = `reveal-delay-${(index % 3) + 1}`;
        card.classList.add(delayClass);
    });

    const contactCard = document.querySelector('.contact-card');
    if (contactCard) contactCard.classList.add('reveal-left');

    const mapCard = document.querySelector('.map-card');
    if (mapCard) mapCard.classList.add('reveal-right');

    // Inicializar Intersection Observer
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Dejar de observar una vez animado
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1, // Animar cuando el 10% del elemento sea visible
        rootMargin: '0px 0px -50px 0px' // Activar ligeramente antes de que aparezca completamente
    });

    // Observar elementos
    document.querySelectorAll('.reveal-item, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

    // 5. WhatsApp Link Event Logging (Opcional, para simular analíticas en el futuro)
    const whatsappButtons = document.querySelectorAll('[href*="wa.me"]');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            console.log(`Click en botón de pedido de WhatsApp: ${btn.id || 'Flotante/General'}`);
        });
    });
});
