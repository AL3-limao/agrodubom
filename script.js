// Mobile Menu Toggle
function toggleMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    
    if (mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    } else {
        mobileMenu.classList.add('active');
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    }
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');
        const closeIcon = document.getElementById('close-icon');
        
        mobileMenu.classList.remove('active');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Card Activation
function activateCard(card) {
    card.classList.add('active');
}

function deactivateCard(card) {
    card.classList.remove('active');
}

// Pratica Selection
let selectedPraticaIndex = null;

function selectPratica(index) {
    const praticaCards = document.querySelectorAll('.pratica-card');
    const praticaDetails = document.querySelectorAll('.pratica-details');
    
    // If clicking the same card, toggle it off
    if (selectedPraticaIndex === index) {
        praticaCards[index].classList.remove('active');
        praticaDetails[index].classList.remove('active');
        selectedPraticaIndex = null;
        return;
    }
    
    // Remove active from all
    praticaCards.forEach(card => card.classList.remove('active'));
    praticaDetails.forEach(detail => detail.classList.remove('active'));
    
    // Add active to selected
    praticaCards[index].classList.add('active');
    praticaDetails[index].classList.add('active');
    selectedPraticaIndex = index;
}

// Initialize first pratica as active
window.addEventListener('DOMContentLoaded', () => {
    selectPratica(0);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});