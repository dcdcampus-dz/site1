// Liste de mots interdits pour la modération (exemple basique)
const bannedWords = [
    'insulte', 'bete', 'idiot', 'con', 'stupide', 'nul',
    'merde', 'connard', 'salaud', 'enfoiré', 'connerie',
    // Ajoutez d'autres mots selon vos besoins
];

// Stockage des données
let currentUser = null;
let posts = [];
let currentFilter = 'all';
let currentReplyingTo = null;

// Elements du DOM
const menuBtn = document.getElementById('menuBtn');
const navMobile = document.getElementById('navMobile');
const loginModal = document.getElementById('loginModal');
const replyModal = document.getElementById('replyModal');
const showLoginBtn = document.getElementById('showLoginBtn');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const submitPostBtn = document.getElementById('submitPostBtn');
const submitReplyBtn = document.getElementById('submitReplyBtn');
const userCard = document.getElementById('userCard');
const userInfo = document.getElementById('userInfo');
const newPostCard = document.getElementById('newPostCard');
const postsList = document.getElementById('postsList');
const emptyState = document.getElementById('emptyState');
const categoryBtns = document.querySelectorAll('.category-btn');

// Inputs
const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const postCategory = document.getElementById('postCategory');
const postTitle = document.getElementById('postTitle');
const postContent = document.getElementById('postContent');
const replyContent = document.getElementById('replyContent');
const charCount = document.getElementById('charCount');
const replyCharCount = document.getElementById('replyCharCount');
const moderationWarning = document.getElementById('moderationWarning');
const replyModerationWarning = document.getElementById('replyModerationWarning');

// Toggle menu mobile
menuBtn.addEventListener('click', () => {
    navMobile.classList.toggle('active');
    const icon = menuBtn.querySelector('.menu-icon');
    icon.textContent = navMobile.classList.contains('active') ? '✕' : '☰';
});

// Close mobile menu on link click
document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
        navMobile.classList.remove('active');
        menuBtn.querySelector('.menu-icon').textContent = '☰';
    });
});

// Modals
showLoginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        loginModal.classList.remove('active');
        replyModal.classList.remove('active');
    });
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
    if (e.target === replyModal) {
        replyModal.classList.remove('active');
    }
});

// Login
loginBtn.addEventListener('click', () => {
    const name = userName.value.trim();
    const email = userEmail.value.trim();

    if (!name || !email) {
        alert('Veuillez remplir tous les champs');
        return;
    }

    if (!email.includes('@')) {
        alert('Email invalide');
        return;
    }

    currentUser = { name, email };
    updateUserInterface();
    loginModal.classList.remove('active');
    userName.value = '';
    userEmail.value = '';
});

// Logout
logoutBtn.addEventListener('click', () => {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
        currentUser = null;
        updateUserInterface();
    }
});

// Update user interface
function updateUserInterface() {
    const userPlaceholder = document.querySelector('.user-placeholder');
    
    if (currentUser) {
        userPlaceholder.classList.add('hidden');
        userInfo.classList.remove('hidden');
        document.getElementById('displayUserName').textContent = currentUser.name;
        document.getElementById('displayUserEmail').textContent = currentUser.email;
        newPostCard.style.display = 'block';
    } else {
        userPlaceholder.classList.remove('hidden');
        userInfo.classList.add('hidden');
        newPostCard.style.display = 'none';
    }
}

// Fonction de modération
function containsBannedWords(text) {
    const lowerText = text.toLowerCase();
    return bannedWords.some(word => lowerText.includes(word));
}

// Character counters
postContent.addEventListener('input', () => {
    const count = postContent.value.length;
    charCount.textContent = `${count}/1000 caractères`;
    
    if (containsBannedWords(postContent.value)) {
        moderationWarning.classList.remove('hidden');
    } else {
        moderationWarning.classList.add('hidden');
    }
});

replyContent.addEventListener('input', () => {
    const count = replyContent.value.length;
    replyCharCount.textContent = `${count}/1000 caractères`;
    
    if (containsBannedWords(replyContent.value)) {
        replyModerationWarning.classList.remove('hidden');
    } else {
        replyModerationWarning.classList.add('hidden');
    }
});

// Submit new post
submitPostBtn.addEventListener('click', () => {
    if (!currentUser) {
        alert('Veuillez vous connecter pour publier');
        loginModal.classList.add('active');
        return;
    }

    const category = postCategory.value;
    const title = postTitle.value.trim();
    const content = postContent.value.trim();

    if (!title || !content) {
        alert('Veuillez remplir tous les champs');
        return;
    }

    if (containsBannedWords(title) || containsBannedWords(content)) {
        alert('Votre message contient des mots inappropriés. Merci de modifier votre texte.');
        return;
    }

    const newPost = {
        id: Date.now(),
        author: currentUser.name,
        category: category,
        title: title,
        content: content,
        date: new Date().toISOString(),
        replies: []
    };

    posts.unshift(newPost);
    postTitle.value = '';
    postContent.value = '';
    charCount.textContent = '0/1000 caractères';
    
    renderPosts();
    updateStats();
});

// Category filter
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-category');
        renderPosts();
    });
});

// Render posts
function renderPosts() {
    postsList.innerHTML = '';
    
    const filteredPosts = currentFilter === 'all' 
        ? posts 
        : posts.filter(p => p.category === currentFilter);

    if (filteredPosts.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    filteredPosts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        
        const categoryEmoji = {
            'general': '💬',
            'algorithmique': '🔢',
            'python': '🐍',
            'data-science': '📊',
            'bureautique': '💼'
        };

        const timeAgo = getTimeAgo(new Date(post.date));

        postCard.innerHTML = `
            <div class="post-header">
                <div class="post-author">
                    <div class="author-avatar">${post.author.charAt(0).toUpperCase()}</div>
                    <div class="author-info">
                        <h4>${post.author}</h4>
                        <p>${timeAgo}</p>
                    </div>
                </div>
                <span class="post-category">${categoryEmoji[post.category]} ${getCategoryName(post.category)}</span>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-content">${post.content}</p>
            <div class="post-footer">
                <div class="post-stats">
                    <span>💬 ${post.replies.length} réponse(s)</span>
                </div>
                <button class="reply-btn" onclick="openReplyModal(${post.id})">Répondre</button>
            </div>
            ${post.replies.length > 0 ? `
                <div class="replies-section">
                    <h4 style="margin-bottom: 1rem; color: #4b5563;">Réponses:</h4>
                    ${post.replies.map(reply => `
                        <div class="reply-item">
                            <div class="reply-header">
                                <span class="reply-author">${reply.author}</span>
                                <span class="reply-date">${getTimeAgo(new Date(reply.date))}</span>
                            </div>
                            <p class="reply-content">${reply.content}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        `;

        postsList.appendChild(postCard);
    });
}

// Open reply modal
window.openReplyModal = function(postId) {
    if (!currentUser) {
        alert('Veuillez vous connecter pour répondre');
        loginModal.classList.add('active');
        return;
    }

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    currentReplyingTo = postId;
    document.getElementById('replyToTitle').textContent = `"${post.title}"`;
    replyModal.classList.add('active');
};

// Submit reply
submitReplyBtn.addEventListener('click', () => {
    if (!currentUser || !currentReplyingTo) return;

    const content = replyContent.value.trim();

    if (!content) {
        alert('Veuillez écrire une réponse');
        return;
    }

    if (containsBannedWords(content)) {
        alert('Votre réponse contient des mots inappropriés. Merci de modifier votre texte.');
        return;
    }

    const post = posts.find(p => p.id === currentReplyingTo);
    if (!post) return;

    const newReply = {
        author: currentUser.name,
        content: content,
        date: new Date().toISOString()
    };

    post.replies.push(newReply);
    replyContent.value = '';
    replyCharCount.textContent = '0/1000 caractères';
    replyModal.classList.remove('active');
    
    renderPosts();
    updateStats();
});

// Helper functions
function getCategoryName(category) {
    const names = {
        'general': 'Général',
        'algorithmique': 'Algorithmique',
        'python': 'Python',
        'data-science': 'Data Science',
        'bureautique': 'Bureautique'
    };
    return names[category] || category;
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'À l\'instant';
    if (seconds < 3600) return `Il y a ${Math.floor(seconds / 60)} min`;
    if (seconds < 86400) return `Il y a ${Math.floor(seconds / 3600)} h`;
    return `Il y a ${Math.floor(seconds / 86400)} jour(s)`;
}

function updateStats() {
    document.getElementById('totalPosts').textContent = posts.length;
    const totalReplies = posts.reduce((sum, post) => sum + post.replies.length, 0);
    document.getElementById('totalReplies').textContent = totalReplies;
}

// Initialize
updateUserInterface();
renderPosts();
updateStats();

console.log('🔧 Forum Digital Campus Dz chargé avec succès!');
console.log('📝 Système de modération activé');