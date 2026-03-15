// Shop Category Filter System - Integrated with products.js
document.addEventListener('DOMContentLoaded', function () {
    // Wait for products to be rendered first
    setTimeout(initializeFilters, 200);
});

function initializeFilters() {
    // Add category data attributes to existing sidebar links
    addCategoryAttributes();

    const filterButtons = document.querySelectorAll('.sidebar a[data-category]');

    // Add click handlers to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            const category = this.dataset.category;

            // Update active state
            filterButtons.forEach(btn => btn.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');

            // Use products.js renderProducts function
            if (typeof renderProducts === 'function') {
                renderProducts(category);
            } else {
                // Fallback to manual filtering
                filterProductsManual(category);
            }

            // Re-bind cart buttons after rendering
            setTimeout(() => {
                if (typeof Cart !== 'undefined') {
                    bindCartButtons();
                }
            }, 100);
        });
    });

    // Update category badges with counts
    updateCategoryBadges();

    // Set "All Products" as active by default
    const allButton = document.querySelector('.sidebar a[data-category="all"]');
    if (allButton) {
        allButton.parentElement.classList.add('active');
    }
}

function addCategoryAttributes() {
    // Map sidebar link text to category values
    const categoryMap = {
        'All Products': 'all',
        'Cakes': 'cakes',
        'Cupcakes': 'cupcakes',
        'Donuts': 'donuts',
        'Pastries': 'pastries',
        'Rolls': 'rolls'
    };

    document.querySelectorAll('.sidebar a').forEach(link => {
        const text = link.textContent.trim();
        if (categoryMap[text]) {
            link.dataset.category = categoryMap[text];
        }
    });
}

function filterProductsManual(category) {
    const shopItems = document.querySelectorAll('.shop-item');
    let visibleCount = 0;

    shopItems.forEach(item => {
        const itemCategory = item.dataset.category;

        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.3s ease-in';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    updateResultsCount(visibleCount);
}

function updateResultsCount(count) {
    const itemsLabel = document.querySelector('.items-label');
    if (itemsLabel) {
        itemsLabel.textContent = `Showing ${count || 0} results`;
    }
}

function updateCategoryBadges() {
    // Count items per category from products.js
    if (typeof products !== 'undefined') {
        const counts = {
            'all': getAllProducts().length,
            'cakes': products.cakes.length,
            'cupcakes': products.cupcakes.length,
            'donuts': products.donuts.length,
            'pastries': products.pastries.length,
            'rolls': products.rolls.length
        };

        // Add badges to filter links
        document.querySelectorAll('.sidebar a[data-category]').forEach(link => {
            const category = link.dataset.category;
            const count = counts[category];

            if (count > 0) {
                // Remove existing badge if any
                const existingBadge = link.querySelector('.count-badge');
                if (existingBadge) existingBadge.remove();

                // Add new badge
                const badge = document.createElement('span');
                badge.className = 'count-badge';
                badge.textContent = count;
                badge.style.cssText = `
                    display: inline-block;
                    margin-left: 8px;
                    background: #e91e63;
                    color: white;
                    padding: 2px 8px;
                    border-radius: 10px;
                    font-size: 11px;
                    font-weight: bold;
                `;
                link.appendChild(badge);
            }
        });
    }
}

function bindCartButtons() {
    document.querySelectorAll('.shop-item .btn-box a').forEach(button => {
        // Remove old listeners by cloning
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);

        newButton.addEventListener('click', function (e) {
            e.preventDefault();

            const shopItem = this.closest('.shop-item');
            const product = {
                id: shopItem.dataset.id,
                name: shopItem.dataset.name,
                price: parseFloat(shopItem.dataset.price),
                image: shopItem.dataset.image,
                category: shopItem.dataset.category
            };

            if (typeof Cart !== 'undefined') {
                Cart.addItem(product);
            }
        });
    });
}

// Add CSS animations and styles
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .sidebar li.active a {
        color: #e91e63 !important;
        font-weight: bold;
    }
    
    .shop-item {
        transition: all 0.3s ease;
    }
    
    .count-badge {
        font-family: Arial, sans-serif;
    }
`;
document.head.appendChild(style);
