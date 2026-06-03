document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Efeito Interativo nos Cards (Conexão Campo-Cidade)
    const cards = document.querySelectorAll('.clickable-card');
    const infoPanel = document.getElementById('info-panel');
    const infoText = document.getElementById('info-text');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const extraInfo = card.getAttribute('data-info');
            
            // Atualiza o texto do painel explicativo
            infoText.textContent = extraInfo;
            
            // Exibe o painel com animação removendo a classe hidden
            infoPanel.classList.remove('hidden');
            
            // Destaca visualmente o card selecionado
            cards.forEach(c => c.style.border = "none");
            card.style.border = "2px solid #2e7d32";
        });
    });

    // 2. Efeito de Animação de Números (Contadores de Sustentabilidade)
    const counters = document.querySelectorAll('.counter');
    
    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            // Define a velocidade da contagem baseado no valor final
            const speed = target / 100; 

            const updateCount = () => {
                const count = +counter.innerText;
                if (count < target) {
                    // Se for número quebrado (ex: 4.5), incrementa em float, senão inteiro
                    if (target % 1 !== 0) {
                        counter.innerText = (count + 0.1).toFixed(1);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = Math.ceil(count + speed);
                        setTimeout(updateCount, 15);
                    }
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Ativa os contadores apenas quando o usuário rolar a tela até a seção
    const sectionObserver = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            startCounters();
            sectionObserver.disconnect(); // Roda a animação apenas uma vez
        }
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('sustentabilidade');
    if(statsSection) {
        sectionObserver.observe(statsSection);
    }
});