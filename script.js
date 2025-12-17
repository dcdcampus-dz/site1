// Stockage des inscriptions
let inscriptions = [];

// Elements du DOM
const menuBtn = document.getElementById('menuBtn');
const navMobile = document.getElementById('navMobile');
const submitBtn = document.getElementById('submitBtn');
const downloadBtn = document.getElementById('downloadBtn');
const successMessage = document.getElementById('successMessage');
const downloadSection = document.getElementById('downloadSection');
const studentCount = document.getElementById('studentCount');

// Champs du formulaire
const nomInput = document.getElementById('nom');
const prenomInput = document.getElementById('prenom');
const classeInput = document.getElementById('classe');
const emailInput = document.getElementById('email');
const telephoneInput = document.getElementById('telephone');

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

// Validation du formulaire
function validerFormulaire() {
    const nom = nomInput.value.trim();
    const prenom = prenomInput.value.trim();
    const classe = classeInput.value.trim();
    const email = emailInput.value.trim();
    const telephone = telephoneInput.value.trim();

    if (!nom || !prenom || !classe || !email || !telephone) {
        alert('Veuillez remplir tous les champs obligatoires');
        return false;
    }

    // Validation basique de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Veuillez entrer une adresse email valide');
        return false;
    }

    // Validation basique du téléphone (chiffres et espaces)
    const phoneRegex = /^[0-9\s+()-]+$/;
    if (!phoneRegex.test(telephone)) {
        alert('Veuillez entrer un numéro de téléphone valide');
        return false;
    }

    return true;
}

// Soumission du formulaire
submitBtn.addEventListener('click', () => {
    if (!validerFormulaire()) {
        return;
    }

    // Créer l'objet inscription
    const inscription = {
        id: Date.now(),
        nom: nomInput.value.trim(),
        prenom: prenomInput.value.trim(),
        classeUniversite: classeInput.value.trim(),
        email: emailInput.value.trim(),
        telephone: telephoneInput.value.trim(),
        dateInscription: new Date().toISOString()
    };

    // Ajouter à la liste
    inscriptions.push(inscription);

    // Réinitialiser le formulaire
    nomInput.value = '';
    prenomInput.value = '';
    classeInput.value = '';
    emailInput.value = '';
    telephoneInput.value = '';

    // Afficher le message de succès
    successMessage.classList.remove('hidden');
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);

    // Mettre à jour le compteur
    updateStudentCount();

    // Afficher le bouton de téléchargement
    downloadSection.classList.remove('hidden');

    // Scroll vers le haut du formulaire
    document.getElementById('inscription').scrollIntoView({ behavior: 'smooth' });
});

// Téléchargement du fichier JSON
downloadBtn.addEventListener('click', () => {
    if (inscriptions.length === 0) {
        alert('Aucune inscription à télécharger');
        return;
    }

    // Créer le contenu JSON
    const jsonContent = JSON.stringify(inscriptions, null, 2);

    // Créer un blob
    const blob = new Blob([jsonContent], { type: 'application/json' });

    // Créer un lien de téléchargement
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inscriptions-digital-campus-dz-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Mettre à jour le compteur d'étudiants
function updateStudentCount() {
    studentCount.textContent = inscriptions.length;
}

// Animation du scroll fluide pour tous les liens d'ancrage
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

// Initialiser le compteur
updateStudentCount();

// Console log pour confirmer le chargement
console.log('Digital Campus Dz - Script chargé avec succès!');
console.log('Prêt à collecter les inscriptions...');