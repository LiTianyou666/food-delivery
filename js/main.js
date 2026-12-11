import { initRouter } from './utils/router.js';
import { loadStore } from './state/store.js';
import { addToCart } from './api/api.js';

window.addCart = async function (dishId) {
    try {
        await addToCart(dishId, 1);
        alert('Added to cart successfully!');
    } catch (err) {
        alert('Add to cart failed: ' + err.message);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    loadStore();
    initRouter();
});