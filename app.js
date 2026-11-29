document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Переключение темы (светлая/тёмная) ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Проверяем сохранённую тему в localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    // Обработчик клика по кнопке темы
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

    // --- 2. Живой поиск по кнопкам ---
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

    // --- 3. Заглушки для кнопок (пока мертвые) ---
    // Тут потом ты сможешь прикрутить свои скрипты для каждого раздела
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            console.log(`Нажата кнопка: ${title}. Тут будет твой скрипт.`);
        });
    });

    // --- 4. Регистрация Service Worker для PWA (офлайн-режим) ---
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./service-worker.js')
                .then((reg) => {
                    console.log('Service Worker успешно зарегистрирован. Scope:', reg.scope);
                })
                .catch((err) => {
                    console.error('Ошибка регистрации Service Worker:', err);
                });
        });
    }
    
});