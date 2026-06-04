const themeToggleBtn = document.getElementById('theme-toggle');

// Chequeamos si el usuario ya tenía un modo guardado en su navegador
const currentTheme = localStorage.getItem('theme');

// Si tenía el modo oscuro guardado, lo aplicamos de entrada
if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.innerText = '☀️ Modo Claro';
}

themeToggleBtn.addEventListener('click', () => {
    // Preguntamos qué modo está activo ahora
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        // Pasamos a claro
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerText = '🌙 Modo Oscuro';
    } else {
        // Pasamos a oscuro
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerText = '☀️ Modo Claro';
    }
});
