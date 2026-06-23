export const routes = {
    // Сторінки
    logo: '/',
    home: '/',
    about: '/views/about/',
    mission: '/views/about/mission/',
    why: '/views/about/why/',
    bio: '/views/about/bio/',
    education: '/views/about/education/',
    experience: '/views/about/experience/',
    skills: '/views/about/skills/',
    achievements: '/views/about/achievements/',
    social: '/views/social-links/',
    contacts: '/views/contacts/',
    info: '/views/info/',
    projects: '/views/projects/',
    privacy: '/views/info/privacy/',
    terms: '/views/info/terms/',
    copyright: '/views/info/copyright/',
    faq: '/views/info/faq/',
    contact: '/views/contacts/',

    // Контакти
    phone1: 'tel:+380777721010',
    phone2: 'tel:+380777741010',
    email: 'mailto:vaschuk.roman.777@gmail.com',
    region: 'https://maps.google.com/?q=Волинська обл., Україна',

    // Соцмережі
    telegram: 'https://t.me/vaschuk_roman_777',
    instagram: 'https://www.instagram.com/vaschuk.roman.777',
    github: 'https://github.com/vaschuk-roman-777',
    twitter: 'https://x.com/vaschuk_roman',
    facebook: 'https://www.facebook.com/profile.php?id=61590574085689',
    youtube: 'https://www.youtube.com/@vaschuk.roman.777',
    tiktok: 'https://www.tiktok.com/@vaschuk.roman.777',
    twitch: 'https://www.twitch.tv/vaschuk_roman_777',
    reddit: 'https://www.reddit.com/u/vaschuk_roman_777',
    discord: 'https://discord.com/users/vaschuk.roman.777',
    snapchat: 'https://www.snapchat.com/add/vaschuk_roman',
    threads: 'https://www.threads.com/@vaschuk.roman.777',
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