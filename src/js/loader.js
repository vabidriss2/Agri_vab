/**
 * AGRI VAB — Loader Component
 * Handles the splash screen animation on page load
 */

export function initLoader() {
  // Check if we should show the loader (maybe only once per session or on every refresh as requested)
  const overlay = document.createElement('div');
  overlay.className = 'loader-overlay';
  overlay.id = 'loaderOverlay';

  overlay.innerHTML = `
    <div class="loader-backdrop"></div>
    <div class="loader-content">
      <div class="logo-wrapper">
        <div class="orbit-ring ring-1">
          <div class="paro p1"></div>
          <div class="paro p2"></div>
        </div>
        <div class="orbit-ring ring-2">
          <div class="paro p3"></div>
        </div>
        <div class="orbit-ring ring-3">
          <div class="paro p4"></div>
          <div class="paro p5"></div>
        </div>
        <div class="main-logo">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:var(--color-primary);stop-opacity:1" />
                <stop offset="100%" style="stop-color:var(--color-gold);stop-opacity:1" />
              </linearGradient>
              <filter id="premium-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <!-- Premium Shield/Leaf Shape -->
            <path d="M50 5 L85 25 L85 55 C85 75 50 95 50 95 C50 95 15 75 15 55 L15 25 L50 5 Z" 
                  fill="none" stroke="url(#logoGrad)" stroke-width="2.5" filter="url(#premium-glow)" />
            <path d="M50 25 C50 25 35 40 35 55 C35 70 50 85 50 85 C50 85 65 70 65 55 C65 40 50 25 50 25 Z" 
                  fill="url(#logoGrad)" opacity="0.8" />
            <circle cx="50" cy="55" r="5" fill="white" opacity="0.9" />
          </svg>
        </div>
      </div>
      <div class="loader-brand">
        <span class="brand-text">AGRI VAB</span>
        <div class="loader-progress">
          <div class="progress-bar"></div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Auto-hide when window is loaded (Even faster)
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 500);
  });

  // Fallback: hide after 2.5s anyway
  setTimeout(() => {
    hideLoader();
  }, 2500);
}

export function hideLoader() {
  const overlay = document.getElementById('loaderOverlay');
  if (overlay && !overlay.classList.contains('fade-out')) {
    overlay.classList.add('fade-out');
    setTimeout(() => {
      overlay.remove();
    }, 800);
  }
}
