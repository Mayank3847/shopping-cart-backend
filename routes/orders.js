const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// POST /api/orders - Create order from cart
router.post('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.itemId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let totalAmount = 0;
    for (const cartItem of cart.items) {
      totalAmount += cartItem.itemId.price * cartItem.quantity;
    }

    const order = new Order({
      userId: req.user._id,
      items: cart.items.map(item => ({
        itemId: item.itemId._id,
        quantity: item.quantity
      })),
      totalAmount
    });

    await order.save();

    cart.items = [];
    await cart.save();

    await order.populate('items.itemId');

    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/orders - Get user orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('items.itemId')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;