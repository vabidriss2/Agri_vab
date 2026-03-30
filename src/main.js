/**
 * AGRI VAB — Main Application Entry Point
 */

import './css/variables.css';
import './css/base.css';
import './css/components.css';
import './css/layout.css';
import './css/responsive.css';

import { initI18n } from './js/i18n.js';
import { initHeader } from './js/header.js';
import { initFooter } from './js/footer.js';
import { initAnimations, initCounters, initParallax } from './js/animations.js';

/**
 * Initialize global app features
 */
export function initApp() {
    initI18n();
    initHeader();
    initFooter();

    // Wait a tick for DOM to settle
    requestAnimationFrame(() => {
        initAnimations();
        initCounters();
        initParallax();
    });
}

// Auto-init when DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
