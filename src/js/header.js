/**
 * AGRI VAB — Header Component
 * Dynamic header with scroll effects, mobile menu, and language selector
 */

import { getCurrentLang, t, setLanguage } from './i18n.js';
import { getCurrentCurrency, setCurrency, getAvailableCurrencies, formatPrice } from './currency.js';
import { getCart, removeFromCart, updateQuantity, getCartTotal, getCartCount } from './cart.js';

/**
 * Generate the header HTML
 */
export function renderHeader(activePage = 'home') {
  const lang = getCurrentLang();
  const curr = getCurrentCurrency();
  const langLabels = {
    fr: '🇫🇷 FR',
    en: '🇬🇧 EN',
    ar: '🇸🇦 AR',
    es: '🇪🇸 ES',
    tr: '🇹🇷 TR'
  };

  const currencies = getAvailableCurrencies();

  return `
  <header class="site-header" id="siteHeader">
    <div class="container">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <div class="logo-icon">🌱</div>
          <span class="logo-text">Agri VAB</span>
        </a>

        <nav class="main-nav" id="mainNav">
          <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}" data-i18n="nav.home">${t('nav.home')}</a>
          <a href="products.html" class="nav-link ${activePage === 'products' ? 'active' : ''}" data-i18n="nav.products">${t('nav.products')}</a>
          <a href="services.html" class="nav-link ${activePage === 'services' ? 'active' : ''}" data-i18n="nav.services">${t('nav.services')}</a>
          <a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}" data-i18n="nav.about">${t('nav.about')}</a>
          <a href="blog.html" class="nav-link ${activePage === 'blog' ? 'active' : ''}" data-i18n="nav.blog">${t('nav.blog')}</a>
          <a href="gallery.html" class="nav-link ${activePage === 'gallery' ? 'active' : ''}" data-i18n="nav.gallery">${t('nav.gallery')}</a>
          <a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}" data-i18n="nav.contact">${t('nav.contact')}</a>
        </nav>

        <div class="header-actions">
          <div class="currency-selector selector-group">
            <button class="selector-btn curr-btn" aria-label="Change currency">
              <span class="curr-current">${curr}</span>
              <span class="chevron">▾</span>
            </button>
            <div class="selector-dropdown curr-dropdown">
              ${Object.keys(currencies).map(c => `
                <button class="selector-option curr-option ${c === curr ? 'active' : ''}" data-curr="${c}">${currencies[c].label}</button>
              `).join('')}
            </div>
            </div>
          </div>

          <button class="selector-btn cart-toggle-btn" id="cartToggle" aria-label="View shopping cart">
            <span class="cart-icon">🛒</span>
            <span class="cart-badge">${getCartCount()}</span>
          </button>

          <div class="lang-selector selector-group">
            <button class="selector-btn lang-btn" aria-label="Change language">
              <span class="lang-current">${langLabels[lang] || lang.toUpperCase()}</span>
              <span class="chevron">▾</span>
            </button>
            <div class="selector-dropdown lang-dropdown">
              <button class="selector-option lang-option ${lang === 'fr' ? 'active' : ''}" data-lang="fr">🇫🇷 Français</button>
              <button class="selector-option lang-option ${lang === 'en' ? 'active' : ''}" data-lang="en">🇬🇧 English</button>
              <button class="selector-option lang-option ${lang === 'es' ? 'active' : ''}" data-lang="es">🇪🇸 Español</button>
              <button class="selector-option lang-option ${lang === 'ar' ? 'active' : ''}" data-lang="ar">🇸🇦 العربية</button>
              <button class="selector-option lang-option ${lang === 'tr' ? 'active' : ''}" data-lang="tr">🇹🇷 Türkçe</button>
            </div>
          </div>

          <div class="menu-toggle" id="menuToggle" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
    </div>
  </header>
  
  <div class="cart-drawer" id="cartDrawer">
    <div class="cart-header">
      <h3 class="cart-title" data-i18n="cart.title">${t('cart.title')}</h3>
      <div class="cart-close" id="cartClose">✕</div>
    </div>
    <div class="cart-content" id="cartItems">
      <!-- Cart items injected here -->
    </div>
    <div class="cart-footer">
      <div class="cart-total">
        <span class="cart-total-label" data-i18n="cart.total">${t('cart.total')}</span>
        <span class="cart-total-value" id="cartTotalValue">${formatPrice(getCartTotal())}</span>
      </div>
      <button class="btn btn-primary btn-block" data-i18n="cart.checkout">${t('cart.checkout')}</button>
    </div>
  </div>`;
}

/**
 * Initialize header behaviors
 */
export function initHeader() {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (!header) return;

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 60);
    lastScroll = scrollY;
  }, { passive: true });

  // Check on load
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  }

  // Cart Drawer toggle
  const cartToggle = document.getElementById('cartToggle');
  const cartClose = document.getElementById('cartClose');
  const cartDrawer = document.getElementById('cartDrawer');

  if (cartToggle && cartDrawer) {
    cartToggle.addEventListener('click', () => {
      cartDrawer.classList.add('active');
    });
  }

  if (cartClose && cartDrawer) {
    cartClose.addEventListener('click', () => {
      cartDrawer.classList.remove('active');
    });
  }

  // Dropdowns toggling
  document.addEventListener('click', (e) => {
    // Toggle Language
    const langBtn = e.target.closest('.lang-btn');
    if (langBtn) {
      e.stopPropagation();
      const dropdown = langBtn.nextElementSibling;
      dropdown.classList.toggle('open');
      // Close other
      document.querySelector('.curr-dropdown')?.classList.remove('open');
    }

    // Toggle Currency
    const currBtn = e.target.closest('.curr-btn');
    if (currBtn) {
      e.stopPropagation();
      const dropdown = currBtn.nextElementSibling;
      dropdown.classList.toggle('open');
      // Close other
      document.querySelector('.lang-dropdown')?.classList.remove('open');
    }

    // Handle Language selection
    const langOption = e.target.closest('.lang-option');
    if (langOption) {
      const code = langOption.dataset.lang;
      setLanguage(code);
      langOption.parentElement.classList.remove('open');
      // updateLangSelector(code); // Removed: setLanguage already calls i18n's updateLangSelector
    }

    // Handle Currency selection
    const currOption = e.target.closest('.curr-option');
    if (currOption) {
      const code = currOption.dataset.curr;
      setCurrency(code);
      currOption.parentElement.classList.remove('open');
      // UI update is handled by the currencyChange listener below
    }

    // Close dropdowns when clicking outside
    if (!e.target.closest('.selector-group')) {
      document.querySelectorAll('.selector-dropdown').forEach(d => d.classList.remove('open'));
    }
  });

  // Listen for cart updates
  window.addEventListener('cartUpdate', () => {
    updateCartUI();
  });

  // Initial UI update
  updateCartUI();
}

function updateCartUI() {
  const badge = document.querySelector('.cart-badge');
  const itemsContainer = document.getElementById('cartItems');
  const totalValue = document.getElementById('cartTotalValue');

  if (badge) badge.textContent = getCartCount();
  if (totalValue) totalValue.textContent = formatPrice(getCartTotal());

  if (itemsContainer) {
    const cart = getCart();
    if (cart.length === 0) {
      itemsContainer.innerHTML = `<div class="empty-cart-msg" data-i18n="cart.empty">${t('cart.empty')}</div>`;
    } else {
      itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">${formatPrice(item.priceEur * item.quantity)}</div>
            <div class="cart-item-actions">
              <button class="qty-btn" onclick="AgriVAB.updateQty('${item.id}', -1)">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" onclick="AgriVAB.updateQty('${item.id}', 1)">+</button>
              <button class="remove-btn" onclick="AgriVAB.removeItem('${item.id}')">🗑️</button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }
}

// Global exposure for onclick handlers (legacy but easy for this setup)
window.AgriVAB = {
  updateQty: (id, delta) => updateQuantity(id, delta),
  removeItem: (id) => removeFromCart(id)
};

function updateCurrSelector(code) {
  const btn = document.querySelector('.curr-current');
  if (btn) btn.textContent = code;

  document.querySelectorAll('.curr-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.curr === code);
  });
}

function updateLangSelector(code) {
  const btn = document.querySelector('.lang-current');
  if (btn) {
    const labels = {
      fr: '🇫🇷 FR',
      en: '🇬🇧 EN',
      ar: '🇸🇦 AR',
      es: '🇪🇸 ES',
      tr: '🇹🇷 TR'
    };
    btn.textContent = labels[code] || code.toUpperCase();
  }

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === code);
  });
}
