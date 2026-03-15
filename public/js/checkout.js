// Bellaria Bakery - Checkout Page Functionality

const CheckoutPage = {
    init: async function () {
        await this.renderOrderSummary();
        this.initEvents();
    },

    renderOrderSummary: async function () {
        const cartItems = await Cart.getCart();
        const tbody = document.querySelector('.order-box tbody');
        const subtotalEl = document.querySelector('.cart-subtotal .amount');
        const totalEl = document.querySelector('.order-total .amount');

        if (!tbody) return;

        // Clear existing static content
        tbody.innerHTML = '';

        if (cartItems.length === 0) {
            tbody.innerHTML = '<tr><td colspan="2" class="text-center">Your cart is empty.</td></tr>';
            if (subtotalEl) subtotalEl.textContent = '₹0.00';
            if (totalEl) totalEl.textContent = '₹0.00';
            return;
        }

        let subtotal = 0;

        cartItems.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const tr = document.createElement('tr');
            tr.className = 'cart-item';
            tr.innerHTML = `
                <td class="product-name">${item.name}&nbsp;
                    <strong class="product-quantity">× ${item.quantity}</strong>
                </td>
                <td class="product-total">
                    <span class="woocommerce-Price-amount amount"><span
                            class="woocommerce-Price-currencySymbol">₹</span>${item.price}</span>
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Update Totals
        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;

        // Handle Coupon logic if implemented in cart.js
        let discount = 0;
        if (Coupons.getAppliedCoupon) { // Check if method exists
            const appliedCoupon = Coupons.getAppliedCoupon();
            if (appliedCoupon) {
                const couponResult = Coupons.apply(appliedCoupon.code, subtotal);
                if (couponResult.valid) {
                    discount = couponResult.discount;
                    // You might want to display the coupon being applied
                }
            }
        }

        const total = subtotal - discount;
        if (totalEl) totalEl.textContent = `₹${total.toFixed(2)}`;

        // Store total for payment page
        localStorage.setItem('checkout_total', total);
    },

    initEvents: function () {
        const placeOrderBtn = document.querySelector('.payment-box .theme-btn');
        if (placeOrderBtn) {
            placeOrderBtn.addEventListener('click', async (e) => {
                console.log('Place order button clicked');
                e.preventDefault();

                // Gather form data
                const form = document.querySelector('.checkout-form form');
                const formData = new FormData(form);
                const data = {};
                formData.forEach((value, key) => data[key] = value);

                // Add missing fields if names didn't match perfectly or were manual
                // Note: checkout.html inputs should have 'name' attributes matching what we expect
                // I noticed some inputs had name="field-name" in the original HTML, so I updated them in the HTML step 
                // but just in case, let's make sure we map them or rely on the HTML update.
                // Since I updated names in step 38 (actually I did update names in standard fields, 
                // but let's double check if I missed any 'field-name' replacements).
                // Looking at my previous tool call, I updated 'field-name' to 'billing_city' etc.
                // So FormData should work.

                // Calculate Total
                const totalText = document.querySelector('.order-total .amount').textContent.replace('₹', '').replace(',', '');
                const total = parseFloat(totalText);

                if (total <= 0) {
                    alert('Your cart is empty!');
                    return;
                }
                data.total_amount = total;

                // Get auth token
                const token = localStorage.getItem('token');
                if (!token) {
                    alert('You must be logged in to place an order.');
                    window.location.href = 'login.html';
                    return;
                }

                // Send to Backend
                try {
                    const res = await fetch('http://localhost:3000/api/orders', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify(data)
                    });

                    const result = await res.json();

                    if (res.ok) {
                        // Clear Cart (assuming Cart module has this)
                        if (typeof Cart !== 'undefined') {
                            localStorage.removeItem('cart'); // Manual clear if Cart.clear not avail
                            // Cart.init() // if needed
                        }

                        alert('Order Placed Successfully!');
                        window.location.href = `payment.html?amount=${total}&orderId=${result.orderId}`;
                    } else {
                        alert('Failed to place order: ' + result.error);
                    }
                } catch (error) {
                    console.error('Order error:', error);
                    alert('Something went wrong. Please try again.');
                }
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Ensure Cart is loaded
    if (typeof Cart !== 'undefined') {
        CheckoutPage.init();
    } else {
        console.error('Cart module not loaded!');
    }
});
