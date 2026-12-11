import test from 'node:test';
import assert from 'node:assert/strict';

const noop = () => {};

globalThis.window = {
    location: { hash: '#/' },
    addEventListener: noop,
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop }
};
globalThis.localStorage = globalThis.window.localStorage;
globalThis.document = {
    getElementById: () => null,
    addEventListener: noop,
    querySelector: () => null
};

const { Home } = await import('../js/pages/home.js');
const { Cart } = await import('../js/pages/cart.js');
const { Checkout } = await import('../js/pages/checkout.js');
const { Orders } = await import('../js/pages/orders.js');
const { Login } = await import('../js/pages/login.js');
const { Register } = await import('../js/pages/register.js');
const { Profile } = await import('../js/pages/profile.js');
const { ItemDetail } = await import('../js/pages/itemDetail.js');
const { OrderDetail } = await import('../js/pages/orderDetail.js');
const { NotFound } = await import('../js/pages/notFound.js');

test('Home renders the menu skeleton', () => {
    const html = Home();
    assert.match(html, /Dish Menu/);
    assert.match(html, /id="sort-select"/);
    assert.match(html, /id="veg-check"/);
    assert.match(html, /id="dish-list"/);
    assert.match(html, /id="pagination"/);
});

test('Cart renders the empty container and the checkout button', () => {
    const html = Cart();
    assert.match(html, /Shopping Cart/);
    assert.match(html, /id="cart-list"/);
    assert.match(html, /id="checkout-btn"/);
});

test('Checkout renders the form and keeps the payment section hidden', () => {
    const html = Checkout();
    assert.match(html, /id="checkout-form"/);
    assert.match(html, /name="deliveryTime"/);
    assert.match(html, /id="stripe-payment-section" style="display:none/);
});

test('the three account pages render their forms', () => {
    assert.match(Login(), /id="login-form"/);
    assert.match(Register(), /id="reg-form"/);
    assert.match(Profile(), /id="profile-form"/);
});

test('the list and detail pages start with a loader', () => {
    assert.match(Orders(), /Loading/);
    assert.match(ItemDetail({ id: 'x' }), /Loading/);
    assert.match(OrderDetail({ id: 'x' }), /Loading/);
});

test('NotFound renders the 404 page', () => {
    assert.match(NotFound(), /404 Page Not Found/);
});
