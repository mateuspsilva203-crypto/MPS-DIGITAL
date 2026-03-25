// Esperar o documento carregar
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Inicializa os ícones da biblioteca Lucide
    lucide.createIcons();

    // 2. Função para o botão "Ver Serviços" fazer scroll suave
    const btnVerServicos = document.getElementById('btn-ver-servicos');
    if (btnVerServicos) {
        btnVerServicos.addEventListener('click', (e) => {
            e.preventDefault();
            const secaoServicos = document.getElementById('servicos');
            secaoServicos.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 3. Efeito de transparência no header ao rolar a página
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '15px 8%';
            header.style.background = 'rgba(5, 5, 5, 0.95)';
        } else {
            header.style.padding = '20px 8%';
            header.style.background = 'rgba(8, 8, 8, 0.9)';
        }
    });

    // 4. Animação simples de entrada (opcional)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        observer.observe(section);
    });
});