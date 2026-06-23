export const translations = {
    uk: {
        logo: 'MyWebsite',
        home: 'Головна', about: 'Про мене', contacts: 'Контакти',
        mission: 'Місія та цілі', why: 'Чому обирають мене',
        bio: 'Біографія', education: 'Освіта', experience: 'Досвід роботи',
        skills: 'Навички', achievements: 'Досягнення', social: 'Соціальні мережі',
        info: 'Інформація', projects: 'Мої проєкти',
        privacy: 'Політика конфіденційності', terms: 'Умови використання',
        copyright: 'Авторські права', faq: 'Найчастіші запитання', contact: 'Зв\'язатися зі мною',
        copy: 'Всі права захищені.', region: 'Волинська обл., Україна',
        schedule1: 'Пн-Пт: 8:00 - 21:00', schedule2: 'Сб-Нд: 9:00 - 18:00'
    },
    en: {
        logo: 'MyWebsite',
        home: 'Home', about: 'About', contacts: 'Contacts',
        mission: 'Mission & Goals', why: 'Why Choose Me',
        bio: 'Biography', education: 'Education', experience: 'Experience',
        skills: 'Skills', achievements: 'Achievements', social: 'Social Media',
        info: 'Information', projects: 'My Projects',
        privacy: 'Privacy Policy', terms: 'Terms of Use',
        copyright: 'Copyright', faq: 'FAQ', contact: 'Contact Me',
        copy: 'All rights reserved.', region: 'Volyn region, Ukraine',
        schedule1: 'Mon-Fri: 8:00 - 21:00', schedule2: 'Sat-Sun: 9:00 - 18:00'
    },
    pl: {
        logo: 'MyWebsite',
        home: 'Główna', about: 'O mnie', contacts: 'Kontakty',
        mission: 'Misja i cele', why: 'Dlaczego ja',
        bio: 'Biografia', education: 'Edukacja', experience: 'Doświadczenie',
        skills: 'Umiejętności', achievements: 'Osiągnięcia', social: 'Media społecznościowe',
        info: 'Informacje', projects: 'Moje projekty',
        privacy: 'Polityka prywatności', terms: 'Warunki korzystania',
        copyright: 'Prawa autorskie', faq: 'FAQ', contact: 'Skontaktuj się',
        copy: 'Wszelkie prawa zastrzeżone.', region: 'Obwód wołyński, Ukraina',
        schedule1: 'Pon-Pt: 8:00 - 21:00', schedule2: 'Sob-Nd: 9:00 - 18:00'
    }
};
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