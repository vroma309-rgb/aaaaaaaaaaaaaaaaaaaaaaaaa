import { initLang } from '../core/lang.js';

fetch('/components/footer.html')
    .then(response => {
        if (!response.ok) throw new Error('Footer not found');
        return response.text();
    })
    .then(html => {
        document.getElementById('footer').innerHTML = html;
        initLang();
    });