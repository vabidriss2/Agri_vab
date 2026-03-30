/**
 * AGRI VAB — Currency System
 * Simple currency switching and formatting
 */

const CURRENCIES = {
    EUR: { symbol: '€', rate: 1, label: 'EUR (€)' },
    USD: { symbol: '$', rate: 1.09, label: 'USD ($)' },
    MAD: { symbol: 'DH', rate: 10.9, label: 'MAD (DH)' },
    XAF: { symbol: 'FCFA', rate: 655.957, label: 'XAF (FCFA) - CEMAC' },
    CDF: { symbol: 'FC', rate: 2800, label: 'CDF (FC) - RD Congo' },
    AOA: { symbol: 'Kz', rate: 910, label: 'AOA (Kz) - Angola' },
    BIF: { symbol: 'FBu', rate: 3100, label: 'BIF (FBu) - Burundi' },
    RWF: { symbol: 'FRw', rate: 1400, label: 'RWF (FRw) - Rwanda' },
    STN: { symbol: 'Db', rate: 24.5, label: 'STN (Db) - S.Tomé' },
    NGN: { symbol: '₦', rate: 1600, label: 'NGN (₦) - Nigeria' }
};

const DEFAULT_CURRENCY = 'EUR';
let currentCurrency = localStorage.getItem('agri-vab-currency') || DEFAULT_CURRENCY;

/**
 * Get current currency code
 */
export function getCurrentCurrency() {
    return currentCurrency;
}

/**
 * Set current currency
 */
export function setCurrency(code) {
    if (!CURRENCIES[code]) return;
    currentCurrency = code;
    localStorage.setItem('agri-vab-currency', code);

    // Dispatch event so other components can update
    window.dispatchEvent(new CustomEvent('currencyChange', { detail: { currency: code } }));
}

/**
 * Format a price based on current currency
 * @param {number|string} priceInEur - Price in Base currency (EUR)
 */
export function formatPrice(priceInEur) {
    const config = CURRENCIES[currentCurrency];
    let converted = (parseFloat(priceInEur) * config.rate);

    // Professional rounding for XAF (usually no decimals in FCFA)
    if (currentCurrency === 'XAF') {
        return `${Math.round(converted).toLocaleString()} ${config.symbol}`;
    }

    return `${converted.toFixed(2)} ${config.symbol}`;
}

/**
 * Get all available currencies
 */
export function getAvailableCurrencies() {
    return CURRENCIES;
}
