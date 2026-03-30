/**
 * AGRI VAB — Footer Component
 */

import { t } from './i18n.js';

/**
 * Generate the footer HTML
 */
export function renderFooter() {
    return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo">
            <div class="logo-icon">🌱</div>
            <span class="logo-text" style="color:white">Agri VAB</span>
          </a>
          <p data-i18n="footer.description">${t('footer.description')}</p>
          <div class="footer-social">
            <a href="#" aria-label="Facebook" title="Facebook">📘</a>
            <a href="#" aria-label="Instagram" title="Instagram">📷</a>
            <a href="#" aria-label="Twitter" title="Twitter">🐦</a>
            <a href="#" aria-label="YouTube" title="YouTube">🎬</a>
          </div>
        </div>

        <div class="footer-col">
          <h4 class="footer-title" data-i18n="footer.quick_links">${t('footer.quick_links')}</h4>
          <div class="footer-links">
            <a href="index.html" class="footer-link" data-i18n="nav.home">${t('nav.home')}</a>
            <a href="products.html" class="footer-link" data-i18n="footer.our_products">${t('footer.our_products')}</a>
            <a href="services.html" class="footer-link" data-i18n="footer.our_services">${t('footer.our_services')}</a>
            <a href="about.html" class="footer-link" data-i18n="nav.about">${t('nav.about')}</a>
            <a href="blog.html" class="footer-link" data-i18n="nav.blog">${t('nav.blog')}</a>
          </div>
        </div>

        <div class="footer-col">
          <h4 class="footer-title" data-i18n="footer.contact_info">${t('footer.contact_info')}</h4>
          <div class="footer-links">
            <span class="footer-link">📍 <span data-i18n="contact.info_address_value">${t('contact.info_address_value')}</span></span>
            <span class="footer-link">📞 <span data-i18n="contact.info_phone_value">${t('contact.info_phone_value')}</span></span>
            <span class="footer-link">✉️ <span data-i18n="contact.info_email_value">${t('contact.info_email_value')}</span></span>
            <span class="footer-link">🕐 <span data-i18n="contact.info_hours_value">${t('contact.info_hours_value')}</span></span>
          </div>
        </div>

        <div class="footer-col">
          <h4 class="footer-title" data-i18n="footer.follow_us">${t('footer.follow_us')}</h4>
          <div class="footer-links">
            <a href="gallery.html" class="footer-link" data-i18n="nav.gallery">${t('nav.gallery')}</a>
            <a href="contact.html" class="footer-link" data-i18n="footer.contact_us">${t('footer.contact_us')}</a>
            <a href="#" class="footer-link" data-i18n="footer.legal">${t('footer.legal')}</a>
            <a href="#" class="footer-link" data-i18n="footer.privacy">${t('footer.privacy')}</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Agri VAB. <span data-i18n="footer.rights">${t('footer.rights')}</span></span>
        <span>
          <a href="#" data-i18n="footer.legal">${t('footer.legal')}</a> · 
          <a href="#" data-i18n="footer.privacy">${t('footer.privacy')}</a>
        </span>
      </div>
    </div>
  </footer>

  <!-- Cookie Banner -->
  <div class="cookie-banner" id="cookieBanner">
    <p data-i18n="cookie.message">${t('cookie.message')}</p>
    <div class="cookie-actions">
      <button class="btn btn-primary btn-sm" id="cookieAccept" data-i18n="cookie.accept">${t('cookie.accept')}</button>
      <button class="btn btn-secondary btn-sm" id="cookieDecline" data-i18n="cookie.decline">${t('cookie.decline')}</button>
    </div>
  </div>

  <!-- Back to Top -->
  <button class="back-to-top" id="backToTop" aria-label="Back to top">↑</button>`;
}

/**
 * Initialize footer behaviors
 */
export function initFooter() {
    // Cookie banner
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieDecline = document.getElementById('cookieDecline');

    if (cookieBanner && !localStorage.getItem('agri-vab-cookies')) {
        setTimeout(() => cookieBanner.classList.add('show'), 2000);
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('agri-vab-cookies', 'accepted');
            cookieBanner.classList.remove('show');
        });
    }

    if (cookieDecline) {
        cookieDecline.addEventListener('click', () => {
            localStorage.setItem('agri-vab-cookies', 'declined');
            cookieBanner.classList.remove('show');
        });
    }

    // Back to top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}
