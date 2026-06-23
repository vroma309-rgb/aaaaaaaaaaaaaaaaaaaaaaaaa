document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.remove('theme-dark', 'theme-light');
        body.classList.add(savedTheme);
    }

    // Делегування — чекаємо клік на документі
    document.addEventListener('click', (e) => {
        if (e.target.closest('#theme-toggle')) {
            e.preventDefault();

            body.classList.add('theme-transition');

            if (body.classList.contains('theme-dark')) {
                body.classList.remove('theme-dark');
                body.classList.add('theme-light');
                localStorage.setItem('theme', 'theme-light');
            } else {
                body.classList.remove('theme-light');
                body.classList.add('theme-dark');
                localStorage.setItem('theme', 'theme-dark');
            }

            setTimeout(() => {
                body.classList.remove('theme-transition');
            }, 500);
        }
    });
});