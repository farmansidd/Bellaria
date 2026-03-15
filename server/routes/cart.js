const express = require('express');
const router = express.Router();
const db = require('../database');
const verifyToken = require('../middleware/auth');

// Helper to get or create cart for user
const getOrCreateCart = (userId) => {
    return new Promise((resolve, reject) => {
        db.get('SELECT id FROM carts WHERE user_id = ?', [userId], (err, row) => {
            if (err) return reject(err);
            if (row) return resolve(row.id);

            db.run('INSERT INTO carts (user_id) VALUES (?)', [userId], function (err) {
                if (err) return reject(err);
                resolve(this.lastID);
            });
        });
    });
};

// GET Cart
router.get('/', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const cartId = await getOrCreateCart(userId);

        db.all('SELECT * FROM cart_items WHERE cart_id = ?', [cartId], (err, rows) => {
            if (err) return res.status(500).json({ error: 'Database error' });

            const cart = rows.map(row => {
                const data = JSON.parse(row.item_data);
                return {
                    ...data,
                    cartItemId: row.id, // Use DB ID as handle
                    quantity: row.quantity
                };
            });
            res.json(cart);
        });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// POST Add Item
router.post('/items', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const { product_id, quantity, item_data } = req.body;
        const cartId = await getOrCreateCart(userId);

        // item_data contains name, price, customizations etc.
        // We check if this exact product+customization combo exists is tricky on backend 
        // without parsing JSON. For simplicity, we trust frontend logic or just insert.
        // Better: Check based on product_id matches, then compare JSON if needed?
        // MVP Approach: Just insert user logic from frontend ensures merging? 
        // Actually, frontend sends "add this". Backend should check if same item exists.
        // But `item_data` is a JSON string. 
        // Let's rely on frontend sending the update if it knows ID, or backend doing a smart check?
        // Let's do a smart check: Select all items for cart, compare ID + Customizations in memory

        db.all('SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?', [cartId, product_id], (err, rows) => {
            if (err) return res.status(500).json({ error: 'DB Error' });

            let existingItem = null;
            const newItemData = typeof item_data === 'string' ? JSON.parse(item_data) : item_data;

            // Find matching item based on customizations equality
            const newItemKey = JSON.stringify(newItemData.customizations || []);

            for (let row of rows) {
                const currentData = JSON.parse(row.item_data);
                const currentKey = JSON.stringify(currentData.customizations || []);
                if (currentKey === newItemKey) {
                    existingItem = row;
                    break;
                }
            }

            if (existingItem) {
                // Update Quantity
                const newQty = existingItem.quantity + quantity;
                db.run('UPDATE cart_items SET quantity = ? WHERE id = ?', [newQty, existingItem.id], (err) => {
                    if (err) return res.status(500).json({ error: 'Update failed' });
                    res.json({ message: 'Updated quantity', cartItemId: existingItem.id });
                });
            } else {
                // Insert New
                const dataStr = JSON.stringify(newItemData);
                db.run('INSERT INTO cart_items (cart_id, product_id, quantity, item_data) VALUES (?, ?, ?, ?)',
                    [cartId, product_id, quantity, dataStr],
                    function (err) {
                        if (err) return res.status(500).json({ error: 'Insert failed' });
                        res.json({ message: 'Item added', cartItemId: this.lastID });
                    }
                );
            }
        });

    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// PUT Update Quantity
router.put('/items/:id', verifyToken, (req, res) => {
    const { quantity } = req.body;
    // ensure user owns this item via cart_id join? 
    // MVP: Trusted ID for now, or add check.
    // Let's add basic check owner middleware later or just run update.

    // Proper way:
    // UPDATE cart_items SET quantity = ? WHERE id = ? AND cart_id IN (SELECT id FROM carts WHERE user_id = ?)
    const userId = req.user.id;

    db.run(`UPDATE cart_items SET quantity = ? 
            WHERE id = ? AND cart_id IN (SELECT id FROM carts WHERE user_id = ?)`,
        [quantity, req.params.id, userId],
        function (err) {
            if (err) return res.status(500).json({ error: 'DB Error' });
            if (this.changes === 0) return res.status(404).json({ error: 'Item not found or unauthorized' });
            res.json({ message: 'Updated' });
        });
});

// DELETE Remove Item
router.delete('/items/:id', verifyToken, (req, res) => {
    const userId = req.user.id;
    db.run(`DELETE FROM cart_items 
            WHERE id = ? AND cart_id IN (SELECT id FROM carts WHERE user_id = ?)`,
        [req.params.id, userId],
        function (err) {
            if (err) return res.status(500).json({ error: 'DB Error' });
            res.json({ message: 'Deleted' });
        });
});

// POST Merge (LocalStorage -> DB)
router.post('/merge', verifyToken, async (req, res) => {
    const { items } = req.body; // Array of items from localStorage
    const userId = req.user.id;

    if (!items || !Array.isArray(items)) return res.status(400).json({ error: 'Invalid items' });

    try {
        const cartId = await getOrCreateCart(userId);

        // Process sequentially to reuse logic? 
        // Or bulk insert? "Smart One" logic above is complex.
        // Let's re-use the "Add Item" logic effectively by iterating.
        // Note: Performance hit for many items, but carts are small.

        // We will just loop and call the internal logic.
        // Refactoring "Add Item" logic to a function would be best. 
        // For MVP, lets just insert blindly IF not duplicate logic?
        // Actually, the "Add" endpoint logic handles duplicates. 
        // We can just suggest frontend calls "Add" for each?
        // No, one request is better. 

        // Simplified Merge: 
        // 1. Get all current DB items.
        // 2. For each incoming item, check match. 
        // 3. Update or Insert.

        db.all('SELECT * FROM cart_items WHERE cart_id = ?', [cartId], (err, rows) => {
            if (err) return res.status(500).json({ error: 'DB Error' });

            const dbItems = rows.map(r => ({ ...r, parsedData: JSON.parse(r.item_data) }));
            const stmtUpdate = db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?');
            const stmtInsert = db.prepare('INSERT INTO cart_items (cart_id, product_id, quantity, item_data) VALUES (?, ?, ?, ?)');

            items.forEach(localItem => {
                const localKey = JSON.stringify(localItem.customizations || []);
                let match = null;

                for (let dbItem of dbItems) {
                    if (dbItem.product_id === localItem.id &&
                        JSON.stringify(dbItem.parsedData.customizations || []) === localKey) {
                        match = dbItem;
                        break;
                    }
                }

                if (match) {
                    // Add quantities? Or overwrite? Usually merge adds.
                    // But if local has 1 and DB has 1 -> 2? Yes.
                    // However, to prevent double adding on subsequent logins, 
                    // usually we clear local after merge.
                    const newQty = match.quantity + localItem.quantity;
                    stmtUpdate.run(newQty, match.id);
                } else {
                    stmtInsert.run(cartId, localItem.id, localItem.quantity, JSON.stringify({
                        name: localItem.name,
                        price: localItem.price,
                        image: localItem.image,
                        customizations: localItem.customizations
                    }));
                }
            });

            stmtUpdate.finalize();
            stmtInsert.finalize();
            res.json({ message: 'Merged' });
        });

    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

module.exports = router;
