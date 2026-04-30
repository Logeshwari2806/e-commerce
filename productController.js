const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Seed products (for testing)
// @route   POST /api/products/seed
const seedProducts = async (req, res) => {
    try {
        await Product.deleteMany();
        const createdProducts = await Product.insertMany([
            { title: 'iPhone 15 Pro', description: 'Titanium design, A17 Pro chip.', price: 999.00, imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80', category: 'Mobiles', stock: 15 },
            { title: 'Samsung Galaxy S24', description: 'Galaxy AI is here. Epic camera.', price: 799.00, imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351cb31b?w=800&q=80', category: 'Mobiles', stock: 20 },
            { title: 'Floral Summer Dress', description: 'Breezy and comfortable floral dress for summer days.', price: 45.00, imageUrl: 'https://images.unsplash.com/photo-1515347619362-e6744883d6fd?w=800&q=80', category: 'Dresses', stock: 35 },
            { title: 'Men\'s Formal Suit', description: 'Premium 3-piece suit in classic navy blue.', price: 250.00, imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80', category: 'Dresses', stock: 10 },
            { title: 'Designer Sunglasses', description: 'UV400 polarized aviator sunglasses.', price: 120.00, imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80', category: 'Accessories', stock: 50 },
            { title: 'Leather Watch', description: 'Classic chronograph watch with genuine leather strap.', price: 199.99, imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80', category: 'Accessories', stock: 15 },
            { title: 'Smart Blender', description: 'High-speed blender with preset smart programs.', price: 89.99, imageUrl: 'https://images.unsplash.com/photo-1585237832822-4dc549f3956c?w=800&q=80', category: 'Home Appliances', stock: 25 },
            { title: 'Air Fryer XL', description: 'Oil-free cooking with 6L capacity.', price: 130.00, imageUrl: 'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=800&q=80', category: 'Home Appliances', stock: 12 },
            { title: 'Leather Chappals', description: 'Handcrafted premium leather sandals.', price: 35.00, imageUrl: 'https://images.unsplash.com/photo-1596783069151-54de9ec3e5f2?w=800&q=80', category: 'Footwear', stock: 40 },
            { title: 'Running Sneakers', description: 'Lightweight foam cushioning for marathon running.', price: 110.00, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', category: 'Footwear', stock: 30 },
            { title: 'Drone with 4K Camera', description: 'Foldable drone with 4K video and GPS.', price: 499.00, imageUrl: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80', category: 'Gadgets', stock: 8 },
            { title: 'Noise Cancelling Earbuds', description: 'True wireless earbuds with active noise cancellation.', price: 149.00, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', category: 'Gadgets', stock: 30 }
        ]);
        res.status(201).json(createdProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Toggle Like on product
// @route   POST /api/products/:id/like
const toggleLikeProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        let isLiked = false;
        if (product.likes && product.likes.find(r => r.toString() === req.user._id.toString())) {
            product.likes = product.likes.filter(r => r.toString() !== req.user._id.toString());
        } else {
            if(!product.likes) product.likes = [];
            product.likes.push(req.user._id);
            isLiked = true;
        }
        
        await product.save();
        res.json({ message: isLiked ? 'Product liked' : 'Product unliked', likes: product.likes });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get liked products for a user
// @route   GET /api/products/liked
const getLikedProducts = async (req, res) => {
    try {
        const products = await Product.find({ likes: req.user._id });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getProducts, getProductById, seedProducts, toggleLikeProduct, getLikedProducts };
