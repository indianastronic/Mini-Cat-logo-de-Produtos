document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('darkModeToggle');
    const body = document.body;

    // Função para aplicar o modo com base na preferência salva
    function applyTheme(isDarkMode) {
        if (isDarkMode) {
            body.classList.add('dark-mode');
            toggleButton.innerHTML = '<i class="fas fa-moon"></i>'; // Ícone de Lua
        } else {
            body.classList.remove('dark-mode');
            toggleButton.innerHTML = '<i class="fas fa-sun"></i>'; // Ícone de Sol
        }
    }

    // 1. Carregar o tema salvo (se houver)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        applyTheme(true);
    } else {
        applyTheme(false);
    }

    // 2. Adicionar o evento de clique ao botão
    toggleButton.addEventListener('click', () => {
        const isCurrentlyDark = body.classList.contains('dark-mode');
        
        // Alterna e aplica o tema
        applyTheme(!isCurrentlyDark);

        // Salva a nova preferência
        const newTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
    });
});