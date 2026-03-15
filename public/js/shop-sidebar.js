// Bellaria Bakery - Shop Sidebar Functionality
// Handles: Mini Cart Widget, Price Filter, Tags Widget

const ShopSidebar = {
    init: function () {
        this.initMiniCart();
        this.initPriceFilter();
        this.initTagsWidget();
    },

    // --- Mini Cart Widget ---
    initMiniCart: function () {
        // Initial render
        this.renderMiniCart();

        // Listen for cart updates
        document.addEventListener('cartUpdated', () => {
            this.renderMiniCart();
        });

        // Initialize removing items from mini-cart
        document.querySelector('.sidebar-widget.cart-widget').addEventListener('click', (e) => {
            if (e.target.closest('.remove-item')) {
                const btn = e.target.closest('.remove-item');
                const productId = btn.dataset.id;
                Cart.removeItem(productId);
            }
        });
    },

    renderMiniCart: function () {
        const cartItems = Cart.getCart();
        const container = document.querySelector('.sidebar-widget.cart-widget .shopping-cart-items');
        const subtotalEl = document.querySelector('.sidebar-widget.cart-widget .shopping-cart-total');

        if (!container) return;

        if (cartItems.length === 0) {
            container.innerHTML = '<li class="empty-cart">Your cart is empty.</li>';
            if (subtotalEl) subtotalEl.innerHTML = '<strong>Subtotal:</strong> ₹0';
            return;
        }

        const html = cartItems.map(item => `
            <li class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="thumb" />
                <span class="item-name">${item.name}</span>
                <span class="item-quantity">${item.quantity} x <span class="item-amount">₹${item.price}</span></span>
                <button class="remove-item" data-id="${item.id}"><span class="fa fa-times"></span></button>
            </li>
        `).join('');

        container.innerHTML = html;

        // Update Subtotal
        const subtotal = Cart.getSubtotal();
        if (subtotalEl) subtotalEl.innerHTML = `<strong>Subtotal:</strong> ₹${subtotal}`;
    },

    // --- Price Filter Widget ---
    initPriceFilter: function () {
        const slider = $('.price-range-slider');
        const amount = $('.property-amount');

        if (slider.length) {
            slider.slider({
                range: true,
                min: 0,
                max: 1500,
                values: [0, 1500],
                slide: function (event, ui) {
                    amount.val("₹" + ui.values[0] + " - ₹" + ui.values[1]);
                }
            });
            amount.val("₹" + slider.slider("values", 0) + " - ₹" + slider.slider("values", 1));

            // Handle Filter Button Click
            $('.rangeslider-widget .theme-btn').on('click', function (e) {
                e.preventDefault();
                const minPrice = slider.slider("values", 0);
                const maxPrice = slider.slider("values", 1);
                ShopSidebar.filterByPrice(minPrice, maxPrice);
            });
        }
    },

    filterByPrice: function (min, max) {
        const allProducts = getAllProducts();
        const filtered = allProducts.filter(p => {
            const price = p.onSale ? p.salePrice : p.price;
            return price >= min && price <= max;
        });

        // Use existing render function from products.js/shop-filter.js if possible
        // But since we are cross-referencing, we might need a shared global render.
        // Assuming renderProducts accepts an array? No, it accepted a category string.
        // We need to upgrade renderProducts in products.js to accept an array OR modify the grid directly.

        // Let's modify the DOM directly using the same logic as renderProducts
        const productsContainer = document.querySelector('.our-shop .row.clearfix');
        if (productsContainer) {
            productsContainer.innerHTML = filtered.map(product => generateProductHTML(product)).join('');
            document.querySelector('.items-label').textContent = `Showing ${filtered.length} results`;
        }
    },

    // --- Tags Widget ---
    initTagsWidget: function () {
        const tagList = document.querySelector('.sidebar-widget.tags-widget .tag-list');
        if (!tagList) return;

        // 1. Get all unique tags
        const allProducts = getAllProducts();
        const tags = new Set();
        allProducts.forEach(p => {
            if (p.tags) p.tags.forEach(t => tags.add(t));
        });

        // 2. Render Tags
        const sortedTags = Array.from(tags).sort();
        tagList.innerHTML = sortedTags.map(tag => `<li><a href="#" data-tag="${tag}">${tag}</a></li>`).join('');

        // 3. Handle Click
        tagList.addEventListener('click', (e) => {
            e.preventDefault();
            if (e.target.tagName === 'A') {
                const tag = e.target.dataset.tag;
                this.filterByTag(tag);

                // Active state
                tagList.querySelectorAll('a').forEach(a => a.classList.remove('active')); // Add CSS for active tags if needed
                e.target.classList.add('active');
            }
        });
    },

    filterByTag: function (tag) {
        const allProducts = getAllProducts();
        const filtered = allProducts.filter(p => p.tags && p.tags.includes(tag));

        const productsContainer = document.querySelector('.our-shop .row.clearfix');
        if (productsContainer) {
            productsContainer.innerHTML = filtered.map(product => generateProductHTML(product)).join('');
            document.querySelector('.items-label').textContent = `Showing ${filtered.length} results`;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ShopSidebar.init();
});
