// Script principal para o site "À Procura da Fé"

// Array com todas as páginas do livro
const pages = document.querySelectorAll('.page');
let currentPageIndex = 0;
let isAnimating = false;

// Inicialização
function init() {
    // Mostrar a primeira página (capa)
    showPage(currentPageIndex);
    
    // Adicionar eventos de teclado para navegação
    document.addEventListener('keydown', handleKeyDown);
    
    // Adicionar evento de swipe para dispositivos móveis
    setupSwipeEvents();
    
    // Atualizar índice de navegação
    updateIndexNavigation();
}

// Mostrar uma página específica
function showPage(index) {
    // Esconder todas as páginas
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar a página solicitada
    pages[index].classList.add('active');
    
    // Atualizar índice atual
    currentPageIndex = index;
    
    // Atualizar o índice de navegação
    updateIndexNavigation();
    
    // Rolagem para o topo da página
    pages[index].scrollTop = 0;
}

// Animação de virada de página
function playPageTurnAnimation(direction) {
    if (isAnimating) return;
    
    isAnimating = true;
    const pageTurnEffect = document.querySelector('.page-turn-effect');
    
    // Configurar animação baseada na direção
    if (direction === 'next') {
        pageTurnEffect.style.transform = 'perspective(1500px) rotateY(-30deg) scaleX(1)';
        pageTurnEffect.style.opacity = '0.8';
    } else {
        pageTurnEffect.style.transform = 'perspective(1500px) rotateY(30deg) scaleX(-1)';
        pageTurnEffect.style.opacity = '0.8';
    }
    
    // Resetar animação após um tempo
    setTimeout(() => {
        pageTurnEffect.style.transform = 'perspective(1500px) rotateY(0deg)';
        pageTurnEffect.style.opacity = '0';
        isAnimating = false;
    }, 800);
}

// Avançar para a próxima página
function nextPage() {
    if (currentPageIndex < pages.length - 1 && !isAnimating) {
        playPageTurnAnimation('next');
        
        // Aguardar o início da animação antes de mudar a página
        setTimeout(() => {
            showPage(currentPageIndex + 1);
        }, 300);
    }
}

// Voltar para a página anterior
function prevPage() {
    if (currentPageIndex > 0 && !isAnimating) {
        playPageTurnAnimation('prev');
        
        // Aguardar o início da animação antes de mudar a página
        setTimeout(() => {
            showPage(currentPageIndex - 1);
        }, 300);
    }
}

// Navegar para uma página específica
function goToPage(index) {
    if (index >= 0 && index < pages.length && !isAnimating) {
        const direction = index > currentPageIndex ? 'next' : 'prev';
        playPageTurnAnimation(direction);
        
        // Aguardar o início da animação antes de mudar a página
        setTimeout(() => {
            showPage(index);
        }, 300);
        
        // Fechar o índice se estiver aberto
        closeIndex();
    }
}

// Manipular eventos de teclado
function handleKeyDown(event) {
    switch(event.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
            event.preventDefault();
            nextPage();
            break;
            
        case 'ArrowLeft':
        case 'PageUp':
            event.preventDefault();
            prevPage();
            break;
            
        case 'Home':
            event.preventDefault();
            goToPage(0);
            break;
            
        case 'End':
            event.preventDefault();
            goToPage(pages.length - 1);
            break;
            
        case 'i':
        case 'I':
            if (event.ctrlKey || event.metaKey) {
                event.preventDefault();
                toggleIndex();
            }
            break;
    }
}

// Configurar eventos de swipe para dispositivos móveis
function setupSwipeEvents() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', event => {
        touchStartX = event.changedTouches[0].screenX;
    }, {passive: true});
    
    document.addEventListener('touchend', event => {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});
    
    function handleSwipe() {
        const swipeThreshold = 50; // Mínimo de pixels para considerar um swipe
        const difference = touchStartX - touchEndX;
        
        // Swipe para a direita (voltar)
        if (difference > swipeThreshold) {
            prevPage();
        }
        
        // Swipe para a esquerda (avançar)
        if (difference < -swipeThreshold) {
            nextPage();
        }
    }
}

// Alternar visibilidade do índice
function toggleIndex() {
    const indexContent = document.querySelector('.index-content');
    const isVisible = indexContent.style.display === 'block';
    
    if (isVisible) {
        closeIndex();
    } else {
        openIndex();
    }
}

// Abrir índice
function openIndex() {
    const indexContent = document.querySelector('.index-content');
    indexContent.style.display = 'block';
    
    // Adicionar evento para fechar ao clicar fora
    setTimeout(() => {
        document.addEventListener('click', closeIndexOnClickOutside);
    }, 10);
}

// Fechar índice
function closeIndex() {
    const indexContent = document.querySelector('.index-content');
    indexContent.style.display = 'none';
    
    // Remover evento de clique fora
    document.removeEventListener('click', closeIndexOnClickOutside);
}

// Fechar índice ao clicar fora
function closeIndexOnClickOutside(event) {
    const indexContent = document.querySelector('.index-content');
    const indexToggle = document.querySelector('.index-toggle');
    
    if (!indexContent.contains(event.target) && !indexToggle.contains(event.target)) {
        closeIndex();
    }
}

// Atualizar a navegação do índice
function updateIndexNavigation() {
    const indexLinks = document.querySelectorAll('.index-content a');
    
    indexLinks.forEach((link, index) => {
        if (index === currentPageIndex) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    init();
});

// Exportar funções para uso global (para os eventos onclick no HTML)
window.nextPage = nextPage;
window.prevPage = prevPage;
window.goToPage = goToPage;
window.toggleIndex = toggleIndex;