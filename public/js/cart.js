// Bellaria Bakery - Shopping Cart System using localStorage + Backend API
// Handles cart operations: add, remove, update quantity, calculate totals, sync

const API_URL = 'http://localhost:3000/api';

const Cart = {
    // Check if user is logged in
    getToken: function () {
        return localStorage.getItem('token'); // or 'admin_token' if distinct, but usually 'token' for users
    },

    // Get cart items
    getCart: async function () {
        const token = this.getToken();
        if (token) {
            try {
                const res = await fetch(`${API_URL}/cart`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) return await res.json();
            } catch (e) {
                console.error('Failed to fetch user cart', e);
            }
            return []; // Return empty on error or handle gracefully
        } else {
            const cart = localStorage.getItem('bellaria_cart');
            return cart ? JSON.parse(cart) : [];
        }
    },

    // Save cart (Local Only - API handles remote storage automatically)
    saveLocalCart: function (cart) {
        localStorage.setItem('bellaria_cart', JSON.stringify(cart));
        this.updateCartCount();
        this.dispatchCartEvent(cart); // Pass cart explicitly
    },

    // Dispatch custom event for UI updates
    dispatchCartEvent: function (cart) {
        // We pass the data in the event detail
        const event = new CustomEvent('cartUpdated', { detail: { cart: cart } });
        document.dispatchEvent(event);
    },

    // Add item to cart
    addItem: async function (product) {
        const token = this.getToken();

        // Prepare Item Data (Consistent structure for both Local and DB)
        const sortedCustomizations = product.customizations
            ? [...product.customizations].sort((a, b) => a.id.localeCompare(b.id))
            : [];
        const itemData = {
            id: product.id,
            name: product.name,
            price: product.price,
            basePrice: product.basePrice || product.price,
            image: product.image,
            category: product.category,
            customizations: product.customizations || []
        };
        const customizationKey = JSON.stringify(sortedCustomizations);
        // Composite Key mainly for LocalStorage usage
        const cartItemId = `${product.id}-${customizationKey}`;

        if (token) {
            // API Mode
            try {
                const res = await fetch(`${API_URL}/cart/items`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        product_id: product.id,
                        quantity: product.quantity || 1,
                        item_data: itemData
                    })
                });

                if (res.ok) {
                    this.showNotification(`${product.name} added to cart!`);
                    await this.updateCartCount(); // Fetch fresh state
                    const newCart = await this.getCart();
                    this.dispatchCartEvent(newCart);
                    return newCart;
                } else {
                    if (res.status === 401 || res.status === 403) {
                        alert('Session expired. Please login again.');
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        window.location.href = 'login.html';
                        return;
                    }
                    console.error('API Error adding item');
                }
            } catch (e) {
                console.error('Network error adding item', e);
            }
        } else {
            // LocalStorage Mode
            let cart = JSON.parse(localStorage.getItem('bellaria_cart') || '[]');
            const existingItem = cart.find(item => item.cartItemId === cartItemId);

            if (existingItem) {
                existingItem.quantity += (product.quantity || 1);
            } else {
                cart.push({
                    ...itemData,
                    cartItemId: cartItemId,
                    quantity: product.quantity || 1
                });
            }
            this.saveLocalCart(cart);
            this.showNotification(`${product.name} added to cart!`);
            return cart;
        }
    },

    // Remove item from cart
    removeItem: async function (cartItemId) {
        const token = this.getToken();
        if (token) {
            // API Mode: cartItemId is the integer DB ID
            try {
                const res = await fetch(`${API_URL}/cart/items/${cartItemId}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    await this.updateCartCount();
                    const newCart = await this.getCart();
                    this.dispatchCartEvent(newCart);
                }
            } catch (e) { console.error(e); }
        } else {
            // Local Mode
            let cart = JSON.parse(localStorage.getItem('bellaria_cart') || '[]');
            cart = cart.filter(item => item.cartItemId !== cartItemId);
            this.saveLocalCart(cart);
            return cart;
        }
    },

    // Update item quantity
    updateQuantity: async function (cartItemId, quantity) {
        if (quantity <= 0) return this.removeItem(cartItemId);

        const token = this.getToken();
        if (token) {
            try {
                const res = await fetch(`${API_URL}/cart/items/${cartItemId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ quantity })
                });
                if (res.ok) {
                    await this.updateCartCount();
                }
            } catch (e) { console.error(e); }
        } else {
            let cart = JSON.parse(localStorage.getItem('bellaria_cart') || '[]');
            const item = cart.find(item => item.cartItemId === cartItemId);
            if (item) {
                item.quantity = quantity;
                this.saveLocalCart(cart);
            }
            return cart;
        }
    },

    // Get total items count (Helper)
    getTotalItems: function (cart) {
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    // Calculate subtotal (Helper)
    getSubtotal: function (cart) {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    // Update cart count and mini cart logic
    updateCartCount: async function () {
        const cart = await this.getCart();
        const count = this.getTotalItems(cart);

        const cartCountElements = document.querySelectorAll('.cart-btn .count');
        cartCountElements.forEach(el => el.textContent = count);

        this.renderMiniCart(cart);
    },

    // Render Mini Cart Dropdown
    renderMiniCart: function (cartItems) {
        const miniCartContainers = document.querySelectorAll('.shopping-cart');

        miniCartContainers.forEach(container => {
            const list = container.querySelector('.shopping-cart-items');
            if (list) {
                if (cartItems.length === 0) {
                    list.innerHTML = '<li class="cart-item" style="justify-content:center; padding-left:0;">Your cart is empty.</li>';
                } else {
                    list.innerHTML = cartItems.map(item => `
                        <li class="cart-item">
                            <img src="${item.image}" alt="#" class="thumb" />
                            <span class="item-name">${item.name}</span>
                            ${item.customizations && item.customizations.length > 0 ?
                            `<div class="item-addons" style="font-size:12px; color:#777; line-height:1.2; margin-bottom:5px;">
                                    ${item.customizations.map(addon => `+ ${addon.name}`).join('<br>')}
                                 </div>`
                            : ''}
                            <span class="item-quantity">${item.quantity} x <span class="item-amount">₹${item.price.toFixed(2)}</span></span>
                            <a href="shop-single.html?id=${item.id}" class="product-detail"></a>
                            <!-- Pass ID differently based on whether it is string (API) or composite (Local) -->
                            <!-- Ideally, API sends 'cartItemId' property same as local -->
                            <button class="remove-item" onclick="Cart.removeItem('${item.cartItemId}')"><span class="fa fa-times"></span></button>
                        </li>
                    `).join('');
                }
            }

            // Update Mini Cart Total
            const footerTotal = container.querySelector('.shopping-cart-total');
            if (footerTotal) {
                footerTotal.innerHTML = `<strong>Subtotal:</strong> ₹${this.getSubtotal(cartItems).toFixed(2)}`;
            }
        });
    },

    // Merge Local Cart to Server (Call on Login)
    syncLocalCart: async function () {
        const token = this.getToken();
        const localCart = JSON.parse(localStorage.getItem('bellaria_cart') || '[]');

        if (token && localCart.length > 0) {
            console.log('Syncing local cart to server...');
            try {
                await fetch(`${API_URL}/cart/merge`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ items: localCart })
                });
                // Clear local after successful sync
                localStorage.removeItem('bellaria_cart');
                this.updateCartCount(); // Refresh from server
            } catch (e) {
                console.error('Sync failed', e);
            }
        }
    },

    // Clear entire cart (UI helper mostly, or logout)
    clearCart: function () {
        // If logged in, maybe clear server? Usually not.
        // This is usually 'client clean up'.
        localStorage.removeItem('bellaria_cart');
        this.updateCartCount();
    },

    // Show notification
    showNotification: function (message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #e91e63;
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
};

// Coupon System (Kept Local for now, but should ideally be backend validated too)
// For MVP, kept as is, but logic interacts with Subtotal which is calculated client-side still in UI.
const Coupons = {
    codes: {
        'WELCOME10': { type: 'percentage', value: 10, description: '10% off on your order' },
        'SWEET20': { type: 'percentage', value: 20, description: '20% off on your order' },
        'FESTIVE100': { type: 'fixed', value: 100, description: '₹100 off on your order' }
    },

    validate: function (code) {
        return this.codes[code.toUpperCase()] || null;
    },

    apply: function (code, subtotal) {
        const coupon = this.validate(code);
        if (!coupon) return { valid: false, discount: 0, message: 'Invalid coupon code' };

        let discount = 0;
        if (coupon.type === 'percentage') {
            discount = (subtotal * coupon.value) / 100;
        } else if (coupon.type === 'fixed') {
            discount = Math.min(coupon.value, subtotal);
        }

        return {
            valid: true,
            discount: discount,
            message: coupon.description,
            code: code.toUpperCase()
        };
    },

    getAppliedCoupon: function () {
        const coupon = localStorage.getItem('applied_coupon');
        return coupon ? JSON.parse(coupon) : null;
    },

    saveAppliedCoupon: function (couponData) {
        localStorage.setItem('applied_coupon', JSON.stringify(couponData));
    },

    removeAppliedCoupon: function () {
        localStorage.removeItem('applied_coupon');
    }
};


// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function () {
    Cart.updateCartCount();

    // Check for login sync
    Cart.syncLocalCart();

    // Add click handlers for "Add to Cart" buttons
    document.querySelectorAll('.shop-item .btn-box a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            const shopItem = this.closest('.shop-item');
            const product = {
                id: shopItem.dataset.id,
                name: shopItem.dataset.name,
                price: parseFloat(shopItem.dataset.price),
                image: shopItem.dataset.image,
                category: shopItem.dataset.category
            };

            Cart.addItem(product);
        });
    });

    // Listen for custom headerLoaded event (from include-components.js)
    window.addEventListener('headerLoaded', function () {
        console.log('Header loaded, analyzing mini-cart...');
        Cart.updateCartCount();
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);
