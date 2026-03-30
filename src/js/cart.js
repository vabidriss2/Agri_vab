/**
 * AGRI VAB — Shopping Cart System
 */

let cart = JSON.parse(localStorage.getItem('agri-vab-cart')) || [];

export function getCart() {
    return cart;
}

export function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    dispatchEvent();
}

export function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    dispatchEvent();
}

export function updateQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            dispatchEvent();
        }
    }
}

export function clearCart() {
    cart = [];
    saveCart();
    dispatchEvent();
}

export function getCartTotal() {
    return cart.reduce((total, item) => total + (item.priceEur * item.quantity), 0);
}

export function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function saveCart() {
    localStorage.setItem('agri-vab-cart', JSON.stringify(cart));
}

function dispatchEvent() {
    window.dispatchEvent(new CustomEvent('cartUpdate', { detail: { cart, count: getCartCount(), total: getCartTotal() } }));
}
