document.addEventListener('DOMContentLoaded', () => {
    
    // --- Переключение темы ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        }
    });

    // --- Живой поиск по кнопкам ---
    const searchInput = document.getElementById('search-input');
    const menuButtons = document.querySelectorAll('.menu-btn');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        menuButtons.forEach(btn => {
            const title = btn.getAttribute('data-title').toLowerCase();
            if (title.includes(query)) {
                btn.classList.remove('hidden');
            } else {
                btn.classList.add('hidden');
            }
        });
    });

    // --- Заглушки для кнопок ---
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            console.log(`Нажата кнопка: ${title}. Тут будет твой скрипт.`);
        });
    });
});