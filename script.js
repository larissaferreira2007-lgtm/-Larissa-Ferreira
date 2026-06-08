// 1. Alternador de Tema (Modo Escuro / Modo Claro)
const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Verifica se o usuário já tinha uma preferência salva
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});

// 2. Gerador de Fatos Sustentáveis (Interatividade)
const fatos = [
    "A agricultura orgânica consome até 45% menos energia que a convencional.",
    "A rotação de culturas quebra o ciclo de pragas sem precisar de venenos químicos.",
    "Cerca de 1/3 de todo o alimento produzido no mundo é desperdiçado.",
    "A agricultura regenerativa pode sequestrar toneladas de carbono da atmosfera de volta para o solo.",
    "Insetos polinizadores (como abelhas) são responsáveis por 35% da produção global de alimentos."
];

const btnFato = document.getElementById('btn-fato');
const campoFato = document.getElementById('fato-curioso');

btnFato.addEventListener('click', () => {
    // Escolhe um fato aleatório da lista que não seja igual ao atual
    const indiceAleatorio = Math.floor(Math.random() * fatos.length);
    campoFato.textContent = fatos[indiceAleatorio];
    
    // Pequeno efeito visual ao mudar o texto
    campoFato.style.opacity = 0;
    setTimeout(() => {
        campoFato.style.opacity = 1;
        campoFato.style.transition = "opacity 0.5s";
    }, 50);
});