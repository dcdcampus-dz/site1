// Elements du DOM
const menuBtn = document.getElementById('menuBtn');
const navMobile = document.getElementById('navMobile');
const filterTabs = document.querySelectorAll('.filter-tab');
const courseCategories = document.querySelectorAll('.course-category');

// Toggle menu mobile
menuBtn.addEventListener('click', () => {
    navMobile.classList.toggle('active');
    const icon = menuBtn.querySelector('.menu-icon');
    icon.textContent = navMobile.classList.contains('active') ? '✕' : '☰';
});

// Fermer le menu mobile lors du clic sur un lien
const navLinks = navMobile.querySelectorAll('a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMobile.classList.remove('active');
        menuBtn.querySelector('.menu-icon').textContent = '☰';
    });
});

// Système de filtrage des cours
filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Retirer la classe active de tous les onglets
        filterTabs.forEach(t => t.classList.remove('active'));
        
        // Ajouter la classe active à l'onglet cliqué
        tab.classList.add('active');
        
        // Récupérer la catégorie filtrée
        const filter = tab.getAttribute('data-filter');
        
        // Filtrer les cours
        filterCourses(filter);
    });
});

// Fonction de filtrage
function filterCourses(filter) {
    courseCategories.forEach(category => {
        const categoryType = category.getAttribute('data-category');
        
        if (filter === 'all') {
            // Afficher tous les cours
            category.classList.remove('hidden');
            // Animation d'apparition
            category.style.animation = 'fadeIn 0.5s ease-in';
        } else if (categoryType === filter) {
            // Afficher le cours correspondant
            category.classList.remove('hidden');
            category.style.animation = 'fadeIn 0.5s ease-in';
        } else {
            // Cacher les autres cours
            category.classList.add('hidden');
        }
    });
    
    // Scroll vers les cours après filtrage
    if (filter !== 'all') {
        setTimeout(() => {
            const firstVisibleCourse = document.querySelector('.course-category:not(.hidden)');
            if (firstVisibleCourse) {
                firstVisibleCourse.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }
}

// Animation au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les modules de cours
const moduleCards = document.querySelectorAll('.module-card');
moduleCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Smooth scroll pour tous les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation des cartes au survol
courseCategories.forEach(category => {
    const modules = category.querySelectorAll('.module-card');
    
    modules.forEach(module => {
        module.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.02)';
        });
        
        module.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    });
});

// Compteur animé pour les durées (optionnel - effet visuel)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Ajout d'une animation CSS pour le fadeIn
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .course-category {
        animation: fadeIn 0.6s ease-out;
    }
    
    .hidden {
        display: none !important;
    }
`;
document.head.appendChild(style);

// Afficher un message de bienvenue
console.log('🎓 Digital Campus Dz - Page de cours chargée avec succès!');
console.log('📚 Explorez nos formations et choisissez votre parcours');

// Gestion du bouton de retour en haut (optionnel)
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // On pourrait ajouter un bouton "retour en haut" ici si nécessaire
    if (scrollTop > 500) {
        // Afficher le bouton
    } else {
        // Cacher le bouton
    }
});

// Initialisation: s'assurer que tous les cours sont visibles au chargement
window.addEventListener('load', () => {
    courseCategories.forEach(category => {
        category.classList.remove('hidden');
    });
});