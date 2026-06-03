// Alternar Menu Mobile (Abre e fecha)
function toggleMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('active');
}

// Fechar o menu mobile automaticamente ao clicar em um link
document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.remove('active');
    });
});

// Seleção das Práticas (Accordion/Tabs)
function selectPratica(index) {
    const cards = document.querySelectorAll('.pratica-card');
    const details = document.querySelectorAll('.pratica-details');
    
    // Se o elemento clicado já estava ativo, fecha ele
    const jaEstaAtivo = cards[index].classList.contains('active');

    // Reseta todos os cards e detalhes
    cards.forEach(c => c.classList.remove('active'));
    details.forEach(d => d.classList.remove('active'));
    
    // Se não estava ativo antes, ativa o atual
    if (!jaEstaAtivo) {
        cards[index].classList.add('active');
        details[index].classList.add('active');
    }
}

// Inicializa a primeira prática ativa ao carregar a página
window.addEventListener('DOMContentLoaded', () => selectPratica(0));