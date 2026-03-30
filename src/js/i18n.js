/**
 * AGRI VAB — i18n Engine
 * Multi-language support with RTL handling
 */

import frTranslations from '../i18n/fr.json';
import enTranslations from '../i18n/en.json';
import arTranslations from '../i18n/ar.json';
import esTranslations from '../i18n/es.json';
import trTranslations from '../i18n/tr.json';

const translations = {
    fr: frTranslations,
    en: enTranslations,
    ar: arTranslations,
    es: esTranslations,
    tr: trTranslations
};
const RTL_LANGUAGES = ['ar'];
const DEFAULT_LANG = 'fr';

let currentLang = localStorage.getItem('agri-vab-lang') || DEFAULT_LANG;

/**
 * Get a nested translation key (e.g. "nav.home")
 */
export function t(key) {
    const keys = key.split('.');
    let value = translations[currentLang];
    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            return key; // fallback to key if not found
        }
    }
    return value || key;
}

/**
 * Get the current language
 */
export function getCurrentLang() {
    return currentLang;
}

/**
 * Set the language and apply translations
 */
export function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('agri-vab-lang', lang);
    applyTranslations();
    applyDirection();
    updateLangSelector();
    window.dispatchEvent(new CustomEvent('languageChange', { detail: { lang } }));
}

/**
 * Apply translations to all elements with data-i18n attribute
 */
export function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translated = t(key);
        if (translated !== key) {
            el.textContent = translated;
        }
    });

    // Handle placeholder translations
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translated = t(key);
        if (translated !== key) {
            el.placeholder = translated;
        }
    });

    // Handle title/aria-label translations
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        const translated = t(key);
        if (translated !== key) {
            el.title = translated;
        }
    });
}

/**
 * Apply text direction based on language
 */
function applyDirection() {
    const isRTL = RTL_LANGUAGES.includes(currentLang);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
}

/**
 * Update the language selector UI
 */
function updateLangSelector() {
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.lang === currentLang);
    });

    const currentBtn = document.querySelector('.lang-current');
    if (currentBtn) {
        const labels = {
            fr: '🇫🇷 FR',
            en: '🇬🇧 EN',
            ar: '🇸🇦 AR',
            es: '🇪🇸 ES',
            tr: '🇹🇷 TR'
        };
        currentBtn.textContent = labels[currentLang] || currentLang.toUpperCase();
    }
}

/**
 * Initialize the i18n system
 */
export function initI18n() {
    applyDirection();
    applyTranslations();
    updateLangSelector();
}
