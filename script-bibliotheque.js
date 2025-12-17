// Elements du DOM
const menuBtn = document.getElementById('menuBtn');
const navMobile = document.getElementById('navMobile');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resourceCards = document.querySelectorAll('.resource-card');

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

// Fonction de recherche
function searchResources(query) {
    const searchTerm = query.toLowerCase().trim();
    let visibleCount = 0;

    resourceCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const category = card.closest('.resource-category').id.toLowerCase();

        if (searchTerm === '' || 
            title.includes(searchTerm) || 
            description.includes(searchTerm) ||
            category.includes(searchTerm)) {
            card.style.display = 'flex';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // Afficher/masquer les sections vides
    document.querySelectorAll('.resource-category').forEach(section => {
        const visibleCards = section.querySelectorAll('.resource-card[style="display: flex;"]');
        if (visibleCards.length === 0 && searchTerm !== '') {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
        }
    });

    // Message si aucun résultat
    const existingMessage = document.getElementById('noResults');
    if (existingMessage) {
        existingMessage.remove();
    }

    if (visibleCount === 0 && searchTerm !== '') {
        const noResults = document.createElement('div');
        noResults.id = 'noResults';
        noResults.style.cssText = `
            text-align: center;
            padding: 3rem;
            background: white;
            border-radius: 1rem;
            margin: 2rem auto;
            max-width: 600px;
        `;
        noResults.innerHTML = `
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5" style="margin: 0 auto 1rem;">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
            </svg>
            <h3 style="color: #6b7280; margin-bottom: 0.5rem;">Aucun résultat trouvé</h3>
            <p style="color: #9ca3af;">Essayez avec d'autres mots-clés</p>
        `;
        document.querySelector('.main-content .container').appendChild(noResults);
    }
}

// Event listeners pour la recherche
searchBtn.addEventListener('click', () => {
    searchResources(searchInput.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchResources(searchInput.value);
    }
});

// Recherche en temps réel (optionnel)
searchInput.addEventListener('input', (e) => {
    if (e.target.value.length >= 3 || e.target.value.length === 0) {
        searchResources(e.target.value);
    }
});

// Animation des cartes au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
        }
    });
}, observerOptions);

// Observer toutes les cartes
resourceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Bouton retour en haut
const scrollTopBtn = document.createElement('div');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
`;
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll pour les ancres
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

// Tracking des clics sur les boutons de téléchargement (optionnel pour analytics)
document.querySelectorAll('.download-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const resourceTitle = this.closest('.resource-card').querySelector('h3').textContent;
        console.log('📥 Téléchargement/Visite:', resourceTitle);
        
        // Ici vous pouvez ajouter du tracking analytics
        // Par exemple: gtag('event', 'download', { resource: resourceTitle });
    });
});

// Animation de compteur pour les statistiques
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 30);
}

// Animer les statistiques au chargement
window.addEventListener('load', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    const stats = [150, 50, 100, 200];
    
    statNumbers.forEach((stat, index) => {
        animateCounter(stat, stats[index]);
    });
});

// Highlight du texte recherché dans les cartes
function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark style="background: #fef3c7; padding: 0.1rem 0.3rem; border-radius: 0.25rem;">$1</mark>');
}

// Filtrage par catégorie depuis l'URL (exemple: ?cat=python)
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    
    if (category) {
        searchInput.value = category;
        searchResources(category);
        
        // Scroll vers la catégorie
        const categorySection = document.getElementById(category);
        if (categorySection) {
            setTimeout(() => {
                categorySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
});

// Affichage d'un message de bienvenue dans la console
console.log('📚 Bibliothèque Digital Campus Dz chargée avec succès!');
console.log('🔍 Utilisez la barre de recherche pour trouver des ressources');
console.log('💡 Astuce: Tous les liens sont gratuits et légaux!');

// Easter egg: Konami code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        document.body.style.transition = 'all 2s';
        document.body.style.filter = 'hue-rotate(180deg)';
        alert('🎉 Vous avez trouvé l\'easter egg! Continuez à apprendre! 🚀');
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
    }
});