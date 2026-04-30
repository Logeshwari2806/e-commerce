const Order = require('../models/Order');
const User = require('../models/User');

// @desc    Place an order
// @route   POST /api/orders
const placeOrder = async (req, res) => {
    try {
        const { shippingAddress, phoneNumber, paymentMethod } = req.body;
        if(!shippingAddress || !phoneNumber || !paymentMethod) {
            return res.status(400).json({ message: 'Missing required delivery details' });
        }

        const user = await User.findById(req.user._id).populate('cart.product');
        if (user.cart.length === 0) {
            return res.status(400).json({ message: 'No items in cart' });
        }

        let totalAmount = 0;
        const items = user.cart.map(item => {
            totalAmount += item.product.price * item.quantity;
            return {
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price
            };
        });

        const order = new Order({
            user: req.user._id,
            items,
            totalAmount,
            shippingAddress,
            phoneNumber,
            paymentMethod
        });

        const createdOrder = await order.save();
        user.cart = []; // Empty cart after order
        await user.save();

        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user orders
// @route   GET /api/orders/myorders
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).populate('items.product');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { placeOrder, getMyOrders };
