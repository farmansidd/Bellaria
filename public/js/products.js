// Bellaria Bakery - Products Database
// All shop products organized by category with real gallery images

// Customization Options per Category
const ADDONS = {
    cakes: [
        { id: 'eggless', name: 'Eggless', price: 50 },
        { id: 'extra_cream', name: 'Extra Cream', price: 30 },
        { id: 'candles', name: 'Birthday Candles', price: 10 },
        { id: 'msg_card', name: 'Message Card', price: 20 },
        { id: 'knife', name: 'Plastic Knife', price: 5 }
    ],
    cupcakes: [
        { id: 'sprinkles', name: 'Extra Sprinkles', price: 5 },
        { id: 'gift_box', name: 'Gift Box (Pack of 4)', price: 30 },
        { id: 'choco_chip', name: 'Choco Chips', price: 10 }
    ],
    donuts: [
        { id: 'extra_glaze', name: 'Extra Glaze', price: 10 },
        { id: 'choco_dip', name: 'Double Chocolate Dip', price: 20 },
        { id: 'sprinkles', name: 'Colorful Sprinkles', price: 5 }
    ],
    pastries: [
        { id: 'extra_sauce', name: 'Extra Chocolate Sauce', price: 15 },
        { id: 'nuts', name: 'Cashew Nuts', price: 20 },
        { id: 'cherry', name: 'Extra Cherry', price: 5 }
    ],
    rolls: [
        { id: 'ex_sauce', name: 'Extra Sauce', price: 10 },
        { id: 'mayo', name: 'Extra Mayo', price: 10 },
        { id: 'spice', name: 'Extra Spicy', price: 0 }
    ]
};

const products = {
    cakes: [
        { id: 'cake-001', name: 'Vanilla Cake', price: 450, image: 'images/gallery/VanillaCake.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'vanilla', 'sweet', 'party'], description: 'A classic Vanilla Cake that is light, fluffy, and full of flavor. Perfect for any celebration, this cake uses premium vanilla beans for an authentic taste.', customizations: ADDONS.cakes },
        { id: 'cake-002', name: 'Chocolate Cake', price: 480, image: 'images/gallery/chocolate-cake-isolated.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'chocolate', 'dessert', 'popular'], description: 'Rich and decadent Chocolate Cake made with the finest belgian cocoa. A dream come true for chocolate lovers.', customizations: ADDONS.cakes },
        { id: 'cake-003', name: 'Fruit Cake', price: 520, image: 'images/gallery/fruit-cake.png', category: 'cakes', rating: 4, onSale: false, tags: ['cake', 'fruit', 'healthy', 'sweet'], description: 'Loaded with fresh seasonal fruits and glazed to perfection. A refreshing and healthy option for your dessert table.', customizations: ADDONS.cakes },
        { id: 'cake-004', name: 'Matcha Cake', price: 420, image: 'images/gallery/MatchaCake.png', category: 'cakes', rating: 4, onSale: false, tags: ['cake', 'matcha', 'green tea', 'unique'], description: 'An exotic Matcha Cake with an earthy aroma and delicate sweetness. Made with authentic Japanese green tea powder.', customizations: ADDONS.cakes },
        { id: 'cake-005', name: 'Mixed Fruit Cake', price: 460, image: 'images/gallery/MixFruirtcake.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'fruit', 'mix', 'fresh'], description: 'Why choose one fruit when you can have them all? Our Mixed Fruit Cake combines the best seasonal flavors in every bite.', customizations: ADDONS.cakes },
        { id: 'cake-006', name: 'Pineapple Cake', price: 440, image: 'images/gallery/PinApplle_cake.png', category: 'cakes', rating: 4, onSale: false, tags: ['cake', 'pineapple', 'fruit', 'sweet'], description: 'Tangy and sweet Pineapple Cake topped with fresh pineapple slices and cherries. A nostalgic favorite.', customizations: ADDONS.cakes },
        { id: 'cake-007', name: 'Rasmalayi Cake', price: 500, image: 'images/gallery/RasmalayiCake.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'rasmalayi', 'fusion', 'sweet'], description: 'The ultimate fusion dessert! Soft sponge cake soaked in saffron milk and topped with creamy Rasmalai.', customizations: ADDONS.cakes },
        { id: 'cake-008', name: 'Wedding Cake', price: 1250, image: 'images/gallery/Wedding_cake.png', category: 'cakes', rating: 5, onSale: true, salePrice: 999, tags: ['cake', 'wedding', 'special', 'large'], description: 'A grand multi-tiered Wedding Cake designed to make your special day even more memorable. Elegant and delicious.', customizations: ADDONS.cakes },
        { id: 'cake-009', name: 'Birthday Cake', price: 840, image: 'images/gallery/3-1.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'birthday', 'party', 'kids'], description: 'Celebrate in style with our colorful Birthday Cake. Customizable with your favorite toppings and messages.', customizations: ADDONS.cakes },
        { id: 'cake-010', name: 'Red Velvet Cake', price: 550, image: 'images/gallery/3-2.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'red velvet', 'dessert', 'love'], description: 'Velvety soft red sponge with a hint of cocoa, layered with our signature cream cheese frosting.', customizations: ADDONS.cakes },
        { id: 'cake-011', name: 'Black Forest Cake', price: 580, image: 'images/gallery/3-3.jpg', category: 'cakes', rating: 4, onSale: false, tags: ['cake', 'chocolate', 'cream', 'classic'], description: 'Classic Black Forest Cake with layers of chocolate sponge, whipped cream, and cherries. A timeless treat.', customizations: ADDONS.cakes },
        { id: 'cake-012', name: 'Tiramisu Cake', price: 620, image: 'images/gallery/3-4.jpg', category: 'cakes', rating: 5, onSale: false, tags: ['cake', 'coffee', 'dessert', 'italian'], description: 'Coffee-flavored Italian dessert cake. Layers of sponge soaked in espresso and mascarpone cream.', customizations: ADDONS.cakes }
    ],
    cupcakes: [
        { id: 'cupcake-001', name: 'Biscuit Cupcake', price: 80, image: 'images/gallery/cupcake-biscuits.jpg', category: 'cupcakes', rating: 4, onSale: false, tags: ['cupcake', 'biscuit', 'snack'], description: 'Crunchy biscuit topping on a soft vanilla cupcake.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-002', name: 'Blueberry Cupcake', price: 90, image: 'images/gallery/cupcake-blueberry.jpg', category: 'cupcakes', rating: 4, onSale: false, tags: ['cupcake', 'blueberry', 'fruit'], description: 'Bursting with fresh blueberries and topped with violet frosting.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-003', name: 'Chocolate Cupcake', price: 90, image: 'images/gallery/cupcake-chocolate.png', category: 'cupcakes', rating: 5, onSale: false, tags: ['cupcake', 'chocolate', 'sweet'], description: 'Rich chocolate cupcake with chocolate ganache frosting.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-004', name: 'Coffee Cupcake', price: 80, image: 'images/gallery/cupcake-coffe.jpg', category: 'cupcakes', rating: 4, onSale: false, tags: ['cupcake', 'coffee', 'snack'], description: 'For coffee lovers! Infused with espresso and topped with coffee cream.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-005', name: 'Cream Cupcake', price: 100, image: 'images/gallery/cupcake-cream.png', category: 'cupcakes', rating: 5, onSale: false, tags: ['cupcake', 'cream', 'vanilla'], description: 'Simple yet elegant. Fluffy cupcake with a tall swirl of buttercream.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-006', name: 'Matcha Cupcake', price: 90, image: 'images/gallery/cupcake-matcha.jpg', category: 'cupcakes', rating: 4, onSale: false, tags: ['cupcake', 'matcha', 'healthy'], description: 'Green tea infused cupcake, perfect for a light snack.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-007', name: 'Pistachio Cupcake', price: 100, image: 'images/gallery/cupcake-pistache.jpg', category: 'cupcakes', rating: 5, onSale: false, tags: ['cupcake', 'nut', 'snack'], description: 'Nutty pistachio cupcake with real pistachio bits.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-008', name: 'Rose Vanilla Cupcake', price: 90, image: 'images/gallery/cupcake-roseVanilla.jpg', category: 'cupcakes', rating: 4, onSale: false, tags: ['cupcake', 'rose', 'vanilla'], description: 'Delicate rose flavor paired with classic vanilla.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-009', name: 'Royal Cupcake', price: 120, image: 'images/gallery/cupcake-royal.png', category: 'cupcakes', rating: 5, onSale: true, salePrice: 99, tags: ['cupcake', 'special', 'premium'], description: 'A royal treat garnished with edible gold leaf.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-010', name: 'Strawberry Cupcake', price: 90, image: 'images/gallery/cupcake-stroberry.jpg', category: 'cupcakes', rating: 5, onSale: false, tags: ['cupcake', 'strawberry', 'fruit'], description: 'Sweet strawberry cupcake with pink strawberry frosting.', customizations: ADDONS.cupcakes },
        { id: 'cupcake-011', name: 'Vanilla Cupcake', price: 80, image: 'images/gallery/cupcake-vanilla.jpg', category: 'cupcakes', rating: 4, onSale: false, tags: ['cupcake', 'vanilla', 'classic'], description: 'The classic vanilla cupcake that everyone loves.', customizations: ADDONS.cupcakes }
    ],
    donuts: [
        { id: 'donut-001', name: 'Honey Donut', price: 60, image: 'images/gallery/donut-Honey.jpg', category: 'donuts', rating: 4, onSale: false, tags: ['donut', 'honey', 'sweet'], description: 'Glazed with pure honey for a sticky sweet delight.', customizations: ADDONS.donuts },
        { id: 'donut-002', name: 'Chocochips Donut', price: 70, image: 'images/gallery/donut-chocochips.jpg', category: 'donuts', rating: 5, onSale: false, tags: ['donut', 'chocolate', 'kids'], description: 'Covered in chocolate glaze and sprinkled with choco chips.', customizations: ADDONS.donuts },
        { id: 'donut-003', name: 'Chocolate Donut', price: 60, image: 'images/gallery/donut-chocolate.png', category: 'donuts', rating: 4, onSale: false, tags: ['donut', 'chocolate', 'dessert'], description: 'Deep fried donut dipped in rich dark chocolate.', customizations: ADDONS.donuts },
        { id: 'donut-004', name: 'Dry Fruits Donut', price: 70, image: 'images/gallery/donut-dryFruirts.jpg', category: 'donuts', rating: 4, onSale: false, tags: ['donut', 'nuts', 'healthy'], description: 'Crunchy delight topped with chopped almonds and pistachios.', customizations: ADDONS.donuts },
        { id: 'donut-005', name: 'Raspberry Donut', price: 70, image: 'images/gallery/donut-ressberry.jpg', category: 'donuts', rating: 5, onSale: false, tags: ['donut', 'fruit', 'berry'], description: 'Filled with raspberry jam and topped with pink glaze.', customizations: ADDONS.donuts },
        { id: 'donut-006', name: 'Royal Donut', price: 80, image: 'images/gallery/donut-royal.jpg', category: 'donuts', rating: 5, onSale: false, tags: ['donut', 'special', 'premium'], description: 'Premium donut with gourmet toppings.', customizations: ADDONS.donuts },
        { id: 'donut-007', name: 'Strawberry Donut', price: 70, image: 'images/gallery/donut-stroberry.jpg', category: 'donuts', rating: 4, onSale: false, tags: ['donut', 'strawberry', 'fruit'], description: 'Fresh strawberry glaze on a fluffy donut.', customizations: ADDONS.donuts }
    ],
    pastries: [
        { id: 'pastry-001', name: 'Cheese Pastry', price: 120, image: 'images/gallery/pastry-chees.jpg', category: 'pastries', rating: 4, onSale: false, tags: ['pastry', 'cheese', 'savory'], description: 'Savory puff pastry filled with cream cheese.', customizations: ADDONS.pastries },
        { id: 'pastry-002', name: 'Chocolate Pastry', price: 130, image: 'images/gallery/pastry-chocolate.jpg', category: 'pastries', rating: 5, onSale: false, tags: ['pastry', 'chocolate', 'dessert'], description: 'Layers of chocolate sponge and ganache.', customizations: ADDONS.pastries },
        { id: 'pastry-003', name: 'Cream Chocolate Pastry', price: 140, image: 'images/gallery/pastry-creamChocolate.png', category: 'pastries', rating: 5, onSale: false, tags: ['pastry', 'cream', 'chocolate'], description: 'Light cream paired with milk chocolate.', customizations: ADDONS.pastries },
        { id: 'pastry-004', name: 'Mango Pastry', price: 130, image: 'images/gallery/pastry-mango.png', category: 'pastries', rating: 4, onSale: false, tags: ['pastry', 'fruit', 'mango'], description: 'Seasonal special mango pastry with fresh pulp.', customizations: ADDONS.pastries },
        { id: 'pastry-005', name: 'Rasmalayi Pastry', price: 140, image: 'images/gallery/pastry-rasmalayi.png', category: 'pastries', rating: 5, onSale: false, tags: ['pastry', 'fusion', 'sweet'], description: 'East meets West in this Rasmalai flavored pastry.', customizations: ADDONS.pastries },
        { id: 'pastry-006', name: 'Red Velvet Pastry', price: 130, image: 'images/gallery/pastry-redvelvate cake.jpg', category: 'pastries', rating: 4, onSale: false, tags: ['pastry', 'red velvet', 'love'], description: 'Small slice of our famous red velvet cake.', customizations: ADDONS.pastries },
        { id: 'pastry-007', name: 'Strawberry Pastry', price: 130, image: 'images/gallery/pastry-stoberry.png', category: 'pastries', rating: 5, onSale: false, tags: ['pastry', 'fruit', 'strawberry'], description: 'Tangy and sweet strawberry mousse pastry.', customizations: ADDONS.pastries },
        { id: 'pastry-008', name: 'Vanilla Pastry', price: 120, image: 'images/gallery/pastry-vanilla.png', category: 'pastries', rating: 4, onSale: false, tags: ['pastry', 'vanilla', 'classic'], description: 'Classic vanilla sponge pastry.', customizations: ADDONS.pastries },
        { id: 'pastry-009', name: 'White Forest Pastry', price: 150, image: 'images/gallery/pastry-whiteForest.png', category: 'pastries', rating: 5, onSale: true, salePrice: 129, tags: ['pastry', 'white chocolate', 'premium'], description: 'Variant of black forest with white chocolate shavings.', customizations: ADDONS.pastries }
    ],
    rolls: [
        { id: 'roll-001', name: 'Belgium Chocolate Roll', price: 180, image: 'images/gallery/rolls-belgium chocolate.jpg', category: 'rolls', rating: 5, onSale: false, tags: ['roll', 'chocolate', 'belgium'], description: 'Premium Belgium chocolate rolled into a soft sponge.', customizations: ADDONS.rolls },
        { id: 'roll-002', name: 'Biscuit Roll', price: 150, image: 'images/gallery/rolls-biscuits.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'biscuit', 'snack'], description: 'Swiss roll with a crunchy biscuit filling.', customizations: ADDONS.rolls },
        { id: 'roll-003', name: 'Chocolate Roll', price: 160, image: 'images/gallery/rolls-chocolate.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'chocolate', 'dessert'], description: 'Classic chocolate swiss roll.', customizations: ADDONS.rolls },
        { id: 'roll-004', name: 'Coconut Roll', price: 160, image: 'images/gallery/rolls-coconuts.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'coconut', 'tropical'], description: 'Tropical coconut cream filled roll.', customizations: ADDONS.rolls },
        { id: 'roll-005', name: 'Coffee Roll', price: 150, image: 'images/gallery/rolls-coffie.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'coffee', 'morning'], description: 'Perfect companion for your evening tea.', customizations: ADDONS.rolls },
        { id: 'roll-006', name: 'Cream Roll', price: 140, image: 'images/gallery/rolls-creameroll.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'cream', 'classic'], description: 'Old school cream roll with jam.', customizations: ADDONS.rolls },
        { id: 'roll-007', name: 'Fruits & Nuts Roll', price: 190, image: 'images/gallery/rolls-fruitsNnuts.jpg', category: 'rolls', rating: 5, onSale: false, tags: ['roll', 'fruit', 'nuts'], description: 'Loaded with dried fruits and nuts.', customizations: ADDONS.rolls },
        { id: 'roll-008', name: 'Ice Cream Roll', price: 200, image: 'images/gallery/rolls-icecream_roll.png', category: 'rolls', rating: 5, onSale: false, tags: ['roll', 'ice cream', 'cold'], description: 'Frozen dessert roll with ice cream filling.', customizations: ADDONS.rolls },
        { id: 'roll-009', name: 'Matcha Roll', price: 170, image: 'images/gallery/rolls-matcha.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'matcha', 'green tea'], description: 'Healthy matcha flavored tea roll.', customizations: ADDONS.rolls },
        { id: 'roll-010', name: 'Pistachio Roll', price: 180, image: 'images/gallery/rolls-pistacho.jpg', category: 'rolls', rating: 5, onSale: false, tags: ['roll', 'pistachio', 'premium'], description: 'Green pistachio cream rolled in sponge.', customizations: ADDONS.rolls },
        { id: 'roll-011', name: 'Royal Roll', price: 220, image: 'images/gallery/rolls-royalroll.jpg', category: 'rolls', rating: 5, onSale: true, salePrice: 189, tags: ['roll', 'royal', 'special'], description: 'The King of rolls with saffron and cardamom.', customizations: ADDONS.rolls },
        { id: 'roll-012', name: 'Strawberry Roll', price: 160, image: 'images/gallery/rolls-stroberry.jpg', category: 'rolls', rating: 4, onSale: false, tags: ['roll', 'strawberry', 'fruit'], description: 'Pink strawberry roll with fresh jam.', customizations: ADDONS.rolls },
        { id: 'roll-013', name: 'Swiss Roll', price: 170, image: 'images/gallery/rolls-swissroll.jpg', category: 'rolls', rating: 5, onSale: false, tags: ['roll', 'swiss', 'classic'], description: 'Authentic Swiss recipe sponge roll.', customizations: ADDONS.rolls }
    ]
};

// Get all products as flat array
function getAllProducts() {
    return [
        ...products.cakes,
        ...products.cupcakes,
        ...products.donuts,
        ...products.pastries,
        ...products.rolls
    ];
}

// Get products by category
function getProductsByCategory(category) {
    if (category === 'all') return getAllProducts();
    return products[category] || [];
}

// Generate star rating HTML
function generateRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<span class="fa fa-star${i > rating ? ' light' : ''}"></span>`;
    }
    return stars;
}

// Get product by ID
function getProductById(id) {
    const allProducts = getAllProducts();
    return allProducts.find(p => p.id === id);
}

// Generate single product HTML
function generateProductHTML(product) {
    const displayPrice = product.onSale ? product.salePrice : product.price;
    const priceHTML = product.onSale
        ? `<del>₹${product.price}</del> ₹${displayPrice}`
        : `₹${displayPrice}`;

    return `
        <div class="shop-item col-lg-4 col-md-6 col-sm-12" 
             data-id="${product.id}"
             data-name="${product.name}"
             data-price="${displayPrice}"
             data-image="${product.image}"
             data-category="${product.category}">
            <div class="inner-box">
                <div class="image-box">
                    ${product.onSale ? '<div class="sale-tag">sale!</div>' : ''}
                    <figure class="image">
                        <a href="shop-single.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a>
                    </figure>
                    <div class="btn-box">
                        <a href="shop-single.html?id=${product.id}">Customize / Add to Cart</a>
                    </div>
                </div>
                <div class="lower-content">
                    <h4 class="name"><a href="shop-single.html?id=${product.id}">${product.name}</a></h4>
                    <div class="rating">${generateRating(product.rating)}</div>
                    <div class="price">${priceHTML}</div>
                </div>
            </div>
        </div>
    `;
}

// Render all products to shop page
function renderProducts(category = 'all') {
    const productsContainer = document.querySelector('.our-shop .row.clearfix');
    if (!productsContainer) return;

    const productsToShow = getProductsByCategory(category);
    productsContainer.innerHTML = productsToShow.map(product => generateProductHTML(product)).join('');

    // Update results count
    const itemsLabel = document.querySelector('.items-label');
    if (itemsLabel) {
        itemsLabel.textContent = `Showing ${productsToShow.length} results`;
    }
}

// Load product details on shop-single.html
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) return;

    const product = getProductById(productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }

    // --- Update Basic Info ---
    const productDetails = document.querySelector('.product-details');
    const imageEl = document.querySelector('.image-column .image img');
    const lightboxEl = document.querySelector('.image-column .image .lightbox-image');
    const titleEl = document.querySelector('.details-header h4');
    const ratingEl = document.querySelector('.details-header .rating');
    const priceEl = document.querySelector('.details-header .item-price');
    const descriptionEl = document.querySelector('.details-header .text');
    const pageTitle = document.querySelector('.page-title h1');
    const breadcrumb = document.querySelector('.page-breadcrumb li:last-child');
    const categoryLink = document.querySelector('.posted_in a');
    const tabDescription = document.querySelector('#prod-details .content p');

    // Set dataset for cart helper
    if (productDetails) {
        productDetails.dataset.id = product.id;
        productDetails.dataset.name = product.name;
        productDetails.dataset.price = product.onSale ? product.salePrice : product.price;
        productDetails.dataset.image = product.image;
    }

    // Set Text Content
    if (imageEl) imageEl.src = product.image;
    if (lightboxEl) {
        lightboxEl.href = product.image;
        lightboxEl.title = product.name;
    }
    if (titleEl) titleEl.textContent = product.name;
    if (pageTitle) pageTitle.textContent = product.name;
    if (breadcrumb) breadcrumb.textContent = product.name;
    if (categoryLink) {
        categoryLink.textContent = product.category;
        categoryLink.href = `shop.html?category=${product.category}`;
    }
    if (ratingEl) ratingEl.innerHTML = generateRating(product.rating);

    const basePrice = product.onSale ? product.salePrice : product.price;
    if (priceEl) {
        if (product.onSale) {
            priceEl.innerHTML = `<del>₹${product.price.toFixed(2)}</del> ₹${basePrice.toFixed(2)}`;
        } else {
            priceEl.innerHTML = `₹${basePrice.toFixed(2)}`;
        }
    }

    if (descriptionEl) descriptionEl.textContent = product.description;
    if (tabDescription) tabDescription.textContent = product.description;

    // --- Render Customizations ---
    const customizationContainer = document.querySelector('.product-customization');
    if (customizationContainer && product.customizations) {
        customizationContainer.innerHTML = `
            <h5 style="margin-bottom: 10px;">Customize Your Order:</h5>
            ${product.customizations.map((addon, index) => `
                <div class="custom-option">
                    <input type="checkbox" id="addon-${index}" name="addon" value="${addon.price}" data-name="${addon.name}" data-id="${addon.id}">
                    <label for="addon-${index}">${addon.name} (+₹${addon.price.toFixed(2)})</label>
                </div>
            `).join('')}
        `;
    } else if (customizationContainer) {
        customizationContainer.innerHTML = ''; // Clear if no customizations
    }

    // --- Dynamic Price Update Logic ---
    const totalDisplay = document.querySelector('.total-price');
    const qtyInput = document.querySelector('.qty');
    const addToCartBtn = document.querySelector('.add-to-cart');

    function calculateTotal() {
        let currentTotal = basePrice;
        let selectedAddons = [];

        // Add checked addon prices
        document.querySelectorAll('input[name="addon"]:checked').forEach(checkbox => {
            const addonPrice = parseFloat(checkbox.value);
            const addonName = checkbox.dataset.name;
            const addonId = checkbox.dataset.id;
            currentTotal += addonPrice;
            selectedAddons.push({ id: addonId, name: addonName, price: addonPrice });
        });

        // Multiply by quantity
        const quantity = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
        const finalTotal = currentTotal * quantity;

        // Update UI
        if (totalDisplay) {
            totalDisplay.textContent = '₹' + finalTotal.toFixed(2);
        }

        return { finalTotal, selectedAddons, quantity, singleItemPrice: currentTotal };
    }

    // Event Listeners for Changes
    if (qtyInput) qtyInput.addEventListener('change', calculateTotal);
    if (qtyInput) qtyInput.addEventListener('input', calculateTotal);

    // Add listener to container to catch all checkbox changes via delegation or direct
    if (customizationContainer) {
        customizationContainer.addEventListener('change', calculateTotal);
    }

    // Initial calculation
    calculateTotal();

    // --- Add to Cart Logic ---
    if (addToCartBtn) {
        // Remove old listener effectively by cloning (simplest way without named function ref)
        const newBtn = addToCartBtn.cloneNode(true);
        addToCartBtn.parentNode.replaceChild(newBtn, addToCartBtn);

        newBtn.addEventListener('click', function () {
            const { selectedAddons, quantity, singleItemPrice } = calculateTotal();

            // Construct Cart Item Object
            const cartItem = {
                id: product.id,
                name: product.name,
                price: singleItemPrice, // Using the calculated price including addons
                basePrice: basePrice, // Store original base price if needed
                image: product.image,
                category: product.category,
                quantity: quantity,
                customizations: selectedAddons
            };

            // Call Cart API (Assuming Cart is globally available from cart.js)
            if (typeof Cart !== 'undefined') {
                Cart.addItem(cartItem);
            } else {
                console.error('Cart module not loaded');
            }
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    // Check if we are on the shop page (has .our-shop container)
    if (document.querySelector('.our-shop')) {
        renderProducts('all');
    }

    // Check if we are on single product page
    if (document.querySelector('.shop-single')) {
        loadProductDetails();
    }
});
