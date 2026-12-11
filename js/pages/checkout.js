import { api } from '../api/api.js';
import { navigate } from '../utils/router.js';
import { isAddress, isFutureDate } from '../utils/validator.js';

export function Checkout() {
    setTimeout(bindCheckout, 0);
    return `
        <div class="card">
            <h2>Create New Order</h2>
            <div id="checkout-error" class="error-text"></div>
            <form id="checkout-form">
                <div class="form-group">
                    <label>Delivery Address</label>
                    <input name="address" required placeholder="Enter delivery address">
                </div>
                <div class="form-group">
                    <label>Delivery Time</label>
                    <input name="deliveryTime" type="datetime-local" required>
                </div>
                <button type="submit" id="checkout-btn">Confirm Order</button>
                <div id="stripe-payment-section" style="display:none; margin-top: 20px; border-top: 1px solid #eee; padding-top: 15px;">
                    <h4>Secure Payment</h4>
                    <div id="card-element" style="border: 1px solid #ccc; padding: 10px; border-radius: 4px;">
                        <input type="text" placeholder="Card Number (Test: 4242...)" style="width: 100%; padding: 8px; margin-bottom: 8px;" />
                        <input type="text" placeholder="MM/YY" style="width: 50%; padding: 8px;" />
                        <input type="text" placeholder="CVC" style="width: 45%; padding: 8px;" />
                    </div>
                    <button type="button" id="pay-now-btn" style="margin-top: 10px; background: #28a745;">Pay Now</button>
                    <div id="payment-error" class="error-text"></div>
                </div>
            </form>
        </div>
    `;
}

function bindCheckout() {
    const form = document.getElementById('checkout-form');
    const errorEl = document.getElementById('checkout-error');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorEl.textContent = '';

        const btn = document.getElementById('checkout-btn');
        const address = form.address.value.trim();
        const deliveryTime = form.deliveryTime.value;

        if (!isAddress(address)) {
            errorEl.textContent = 'Please enter a delivery address';
            return;
        }
        if (!deliveryTime || !isFutureDate(deliveryTime)) {
            errorEl.textContent = 'Delivery time must be in the future';
            return;
        }

        btn.disabled = true;
        try {
            const cart = await api.getCart();
            const items = Array.isArray(cart) ? cart : (cart?.items || []);
            if (items.length === 0) {
                errorEl.textContent = 'Your cart is empty, cannot place an order';
                btn.disabled = false;
                return;
            }

            await api.createOrder({
                address,
                deliveryTime: new Date(deliveryTime).toISOString()
            });
            showPayment();
        } catch (err) {
            errorEl.textContent = 'Create order failed: ' + err.message;
            btn.disabled = false;
        }
    });
}

function showPayment() {
    const section = document.getElementById('stripe-payment-section');
    const submitBtn = document.getElementById('checkout-btn');
    const payBtn = document.getElementById('pay-now-btn');

    section.style.display = 'block';
    submitBtn.style.display = 'none';
    submitBtn.disabled = true;

    payBtn.onclick = () => {
        payBtn.disabled = true;
        payBtn.textContent = 'Processing...';
        setTimeout(() => navigate('/orders'), 1500);
    };
}
