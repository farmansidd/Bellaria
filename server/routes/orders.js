const express = require('express');
const db = require('../database');
const router = express.Router();
const verifyToken = require('../middleware/auth');

// Create Order (Public/User endpoint)
router.post('/', verifyToken, (req, res) => {
    // Determine user_id if logged in (passed from client or token)
    // For this simple implementation, we'll assume the client might send user_id if available, 
    // or we leave it null for guest checkout.
    // In a real app with JWT, we'd extract this from the token middleware.

    const {
        total_amount,
        billing_first_name,
        billing_last_name,
        billing_company,
        billing_country,
        billing_address_1,
        billing_address_2,
        billing_city,
        billing_state,
        billing_postcode,
        billing_phone,
        billing_email,
        order_notes
    } = req.body;
    const user_id = req.user.id;

    const sql = `INSERT INTO orders (
        user_id, total_amount, 
        billing_first_name, billing_last_name, billing_company, billing_country,
        billing_address_1, billing_address_2, billing_city, billing_state,
        billing_postcode, billing_phone, billing_email, order_notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
        user_id,
        total_amount || 0,
        billing_first_name,
        billing_last_name,
        billing_company,
        billing_country,
        billing_address_1,
        billing_address_2,
        billing_city,
        billing_state,
        billing_postcode,
        billing_phone,
        billing_email,
        order_notes
    ];

    db.run(sql, params, function (err) {
        if (err) {
            console.error('Error creating order:', err);
            return res.status(500).json({ error: 'Failed to create order' });
        }
        const orderId = this.lastID;

        // Now, fetch cart items for the user and move them to order_items
        db.get('SELECT id FROM carts WHERE user_id = ?', [user_id], (err, cart) => {
            if (err) {
                console.error('Error fetching user cart:', err);
                return res.status(500).json({ error: 'Failed to get cart for order' });
            }
            if (!cart) {
                // No cart for user, order created but no items to associate
                return res.status(201).json({ message: 'Order created successfully, but no cart items found', orderId: orderId });
            }

            db.all('SELECT product_id, quantity, item_data FROM cart_items WHERE cart_id = ?', [cart.id], (err, cartItems) => {
                if (err) {
                    console.error('Error fetching cart items:', err);
                    return res.status(500).json({ error: 'Failed to get cart items for order' });
                }

                if (cartItems.length === 0) {
                    return res.status(201).json({ message: 'Order created successfully, but cart was empty', orderId: orderId });
                }

                const insertItemSql = 'INSERT INTO order_items (order_id, product_id, name, quantity, price, item_data) VALUES (?, ?, ?, ?, ?, ?)';
                let itemsInserted = 0;

                cartItems.forEach(cartItem => {
                    const itemData = JSON.parse(cartItem.item_data);
                    db.run(insertItemSql, [orderId, cartItem.product_id, itemData.name, cartItem.quantity, itemData.price, cartItem.item_data], function (err) {
                        if (err) {
                            console.error('Error inserting order item:', err);
                            // Even if one item fails, try to continue and clear cart
                        }
                        itemsInserted++;
                        if (itemsInserted === cartItems.length) {
                            // All items processed, now clear the cart
                            db.run('DELETE FROM cart_items WHERE cart_id = ?', [cart.id], function (err) {
                                if (err) {
                                    console.error('Error clearing cart items:', err);
                                }
                                db.run('DELETE FROM carts WHERE id = ?', [cart.id], function (err) {
                                    if (err) {
                                        console.error('Error deleting cart:', err);
                                    }
                                    res.status(201).json({ message: 'Order created and cart cleared successfully', orderId: orderId });
                                });
                            });
                        }
                    });
                });
            });
        });
    });
});

// Get single order for tracking
router.get('/:id', verifyToken, (req, res) => {
    const orderId = req.params.id;
    const userId = req.user.id;

    // Fetch order details ensuring it belongs to the logged in user
    const sql = `
        SELECT o.*, u.name as user_name 
        FROM orders o 
        JOIN users u ON o.user_id = u.id 
        WHERE o.id = ? AND o.user_id = ?
    `;

    db.get(sql, [orderId, userId], (err, order) => {
        if (err) {
            console.error('Error fetching order:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        if (!order) return res.status(404).json({ error: 'Order not found or unauthorized' });

        // Fetch order items
        db.all('SELECT product_id, name, quantity, price, item_data FROM order_items WHERE order_id = ?', [orderId], (err, items) => {
            if (err) {
                console.error('Error fetching order items:', err);
                return res.status(500).json({ error: 'Database error fetching order items' });
            }
            order.items = items.map(item => {
                try {
                    return {
                        product_id: item.product_id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        item_data: JSON.parse(item.item_data || '{}') // Parse item_data if it exists
                    };
                } catch (e) {
                    console.error('Error parsing item_data for order item:', item, e);
                    return {
                        product_id: item.product_id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        item_data: {}
                    };
                }
            });
            res.json(order);
        });
    });
});

module.exports = router;
