import { translations } from './translations.js';
import { routes } from './routes.js';

export function initLang() {
    const path = window.location.pathname;
    const currentLang = path.split('/')[1];
    const pagePath = path.replace(/^\/(uk|en|pl)/, '');

    // Кнопки мов
    document.querySelectorAll('.header-lang-link').forEach(link => {
        const lang = link.getAttribute('data-lang');
        link.setAttribute('href', `/${lang}${pagePath}`);
        if (lang === currentLang) {
            link.classList.add('header-lang-link--active');
        }
    });

    // Текст
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang]?.[key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Посилання
    document.querySelectorAll('[data-i18n]').forEach(link => {
        const key = link.getAttribute('data-i18n');
        if (routes[key]) {
            const url = routes[key];
            if (url.startsWith('http')) {
                link.setAttribute('href', url);
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            } else if (url.startsWith('tel:') || url.startsWith('mailto:')) {
                link.setAttribute('href', url);
            } else {
                link.setAttribute('href', `/${currentLang}${url}`);
            }
        }
    });
}
// ========================================
// ЯК ДОДАТИ НОВУ СТОРІНКУ:
// ========================================
//
// 1. js/core/routes.js — додати шлях:
//      portfolio: '/views/portfolio/'
//
// 2. js/core/translations.js — додати текст у всі мови:
//      uk: { portfolio: 'Портфоліо' }
//      en: { portfolio: 'Portfolio' }
//      pl: { portfolio: 'Portfolio' }
//
// 3. HTML — додати data-i18n:
//      <a href="#" data-i18n="portfolio">Портфоліо</a>
//
// ========================================
// ЯК ЗМІНИТИ НАЗВУ КЛЮЧА:
// ========================================
//
// 1. js/core/routes.js — змінити ключ:
//      biography: '/views/about/bio/'
//
// 2. js/core/translations.js — змінити ключ у всіх мовах:
//      uk: { biography: 'Біографія' }
//      en: { biography: 'Biography' }
//      pl: { biography: 'Biografia' }
//
// 3. HTML — змінити data-i18n:
//      data-i18n="biography"
//
// ========================================