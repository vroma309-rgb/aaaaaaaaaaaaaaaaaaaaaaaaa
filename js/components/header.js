import { initLang } from '../core/lang.js';

fetch('/components/header.html')
    .then(response => {
        if (!response.ok) throw new Error('Header not found');
        return response.text();
    })
    .then(html => {
        document.getElementById('header').innerHTML = html;
        initLang();
        initBurger();
    });

function initBurger() {
    const burger = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (burger && mobileNav) {
        burger.addEventListener('click', (e) => {
            e.preventDefault();
            burger.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                burger.classList.remove('active');
            });
        });
    }

    function closeMobileMenuOnResize() {
        if (window.innerWidth > 600) {
            const btn = document.getElementById('hamburgerBtn');
            const nav = document.getElementById('mobileNav');
            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
                if (btn) btn.classList.remove('active');
            }
        }
    }

    window.addEventListener('resize', closeMobileMenuOnResize);
}