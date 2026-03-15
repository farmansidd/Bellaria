// Bellaria Bakery - Shopping Cart Page Functionality

const ShoppingCartPage = {
    init: function () {
        this.renderCart();
        this.initEvents();
        this.updateTotals();
    },

    renderCart: function () {
        const cartItems = Cart.getCart();
        const container = document.querySelector('.cart-table tbody');

        if (!container) return; // Not on shopping cart page or error

        if (cartItems.length === 0) {
            container.innerHTML = '<tr><td colspan="6" class="text-center">Your cart is empty. <a href="shop.html">Bo Back to Shop</a></td></tr>';
            return;
        }

        const html = cartItems.map(item => `
            <tr class="cart-item" data-id="${item.cartItemId || item.id}">
                <td class="product-thumbnail"><a href="#"><img src="${item.image}" alt="${item.name}"></a></td>
                <td class="product-name">
                    <a href="#">${item.name}</a>
                    ${item.customizations && item.customizations.length > 0 ?
                `<div class="cart-addons" style="font-size: 13px; color: #888; margin-top: 5px;">
                            ${item.customizations.map(addon => `<div>+ ${addon.name} ($${addon.price.toFixed(2)})</div>`).join('')}
                         </div>`
                : ''}
                </td>
                <td class="product-price">₹${item.price.toFixed(2)}</td>
                <td class="product-quantity">
                    <div class="quantity">
                        <label>Quantity</label>
                        <input type="number" class="qty" name="qty" value="${item.quantity}" min="1">
                    </div>
                </td>
                <td class="product-subtotal"><span class="amount">₹${(item.price * item.quantity).toFixed(2)}</span></td>
                <td class="product-remove">
                    <a href="#" class="remove"><span class="fa fa-times"></span></a>
                </td>
            </tr>
        `).join('');

        container.innerHTML = html;
        this.bindDynamicEvents();
    },

    bindDynamicEvents: function () {
        // Remove Buttons
        document.querySelectorAll('.cart-table .remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const tr = e.target.closest('tr');
                const id = tr.dataset.id;
                Cart.removeItem(id);
                // Re-render handled by logic below via renderCart or direct DOM removal
                // Ideally we re-render or remove row. Let's re-render to separate concerns, 
                // but since we are handling events here, let's just create a listener for cart updates.
            });
        });

        // Quantity Inputs
        document.querySelectorAll('.cart-table .qty').forEach(input => {
            input.addEventListener('change', (e) => {
                const tr = e.target.closest('tr');
                const id = tr.dataset.id;
                const qty = parseInt(e.target.value);
                if (qty > 0) {
                    Cart.updateQuantity(id, qty);
                } else {
                    Cart.removeItem(id);
                }
            });
        });
    },

    updateTotals: function () {
        const subtotal = Cart.getSubtotal();
        const subtotalEls = document.querySelectorAll('.totals-table .price, .totals-table .total-price');

        subtotalEls.forEach(el => {
            el.textContent = `₹${subtotal}`;
        });
    },

    initEvents: function () {
        // Listen for global cart updates to refresh view
        document.addEventListener('cartUpdated', () => {
            this.renderCart();
            this.updateTotals();
        });

        // Coupon Logic
        const applyCouponBtn = document.querySelector('.apply-coupon .coupon-btn');
        if (applyCouponBtn) {
            applyCouponBtn.addEventListener('click', () => {
                const codeInput = document.querySelector('input[name="coupon-code"]');
                const code = codeInput.value;
                const result = Coupons.apply(code, Cart.getSubtotal());

                if (result.valid) {
                    alert(`Coupon Applied: ${result.message}\nDiscount: ₹${result.discount}`);
                    // You might want to update UI to show discount row here
                    this.showDiscount(result.discount);
                } else {
                    alert(result.message);
                }
            });
        }

        // Update Cart Button (can be used to refresh or just visual)
        const updateCartBtn = document.querySelector('.cart-options .cart-btn');
        if (updateCartBtn) {
            updateCartBtn.addEventListener('click', () => {
                location.reload();
            });
        }
    },

    showDiscount: function (discount) {
        // Quick visual hack to show total after discount
        const totalEl = document.querySelector('.totals-table .total-price');
        const subtotal = Cart.getSubtotal();
        const finalTotal = subtotal - discount;
        totalEl.innerHTML = `<del>₹${subtotal}</del> <br> ₹${finalTotal} <span style="font-size:0.8em; color:green;">(-₹${discount})</span>`;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ShoppingCartPage.init();
});
