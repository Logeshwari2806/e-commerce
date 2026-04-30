const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
    {
        title: "iPhone 15 Pro",
        description: "Titanium design, A17 Pro chip, Action button, and a more advanced Pro camera system.",
        price: 999.00,
        imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
        category: "Mobiles",
        stock: 15
    },
    {
        title: "Samsung Galaxy S24 Ultra",
        description: "Galaxy AI is here. Epic camera with 200MP, titanium frame, and built-in S Pen.",
        price: 1299.00,
        imageUrl: "https://images.unsplash.com/photo-1707026727278-f91d5ae13894?auto=format&fit=crop&q=80&w=800",
        category: "Mobiles",
        stock: 20
    },
    {
        title: "MacBook Air M3",
        description: "Supercharged by M3 chip, 13-inch Liquid Retina display, and up to 18 hours of battery life.",
        price: 1099.00,
        imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
        category: "Gadgets",
        stock: 12
    },
    {
        title: "Sony WH-1000XM5",
        description: "Industry-leading noise cancellation, exceptional sound quality, and crystal clear hands-free calling.",
        price: 399.00,
        imageUrl: "https://images.unsplash.com/photo-1644794106607-0152066d400e?auto=format&fit=crop&q=80&w=800",
        category: "Gadgets",
        stock: 25
    },
    {
        title: "Floral Summer Dress",
        description: "Breezy and comfortable floral dress for summer days. Perfect for outdoor events.",
        price: 45.00,
        imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800",
        category: "Dresses",
        stock: 35
    },
    {
        title: "Elegant Evening Gown",
        description: "Stunning evening gown for formal events. Made with premium silk fabric.",
        price: 150.00,
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
        category: "Dresses",
        stock: 10
    },
    {
        title: "Designer Sunglasses",
        description: "UV400 polarized aviator sunglasses with a sleek gold-tone frame.",
        price: 120.00,
        imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800",
        category: "Accessories",
        stock: 50
    },
    {
        title: "Classic Leather Watch",
        description: "Elegant chronograph watch with genuine leather strap and sapphire glass.",
        price: 199.99,
        imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
        category: "Accessories",
        stock: 15
    },
    {
        title: "Professional Espresso Machine",
        description: "Barista-quality espresso at home. 15-bar pump and integrated milk frother.",
        price: 449.99,
        imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&q=80&w=800",
        category: "Home Appliances",
        stock: 20
    },
    {
        title: "Front Load Washing Machine",
        description: "Energy-efficient 8kg front load washing machine with 12 wash programs and steam tech.",
        price: 599.00,
        imageUrl: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=800",
        category: "Home Appliances",
        stock: 12
    },
    {
        title: "Kitchen Mixer Grinder",
        description: "High-performance 750W mixer grinder with 3 stainless steel jars and pulse control.",
        price: 85.00,
        imageUrl: "https://images.unsplash.com/photo-1596225184285-b0b30bb53198?auto=format&fit=crop&q=80&w=800",
        category: "Home Appliances",
        stock: 40
    },
    {
        title: "Heritage Leather Backpack",
        description: "Handcrafted top-grain leather backpack. Durable, stylish, and gets better with age.",
        price: 175.00,
        imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
        category: "Accessories",
        stock: 15
    },
    {
        title: "Classic White Sneakers",
        description: "Clean, minimalist sneakers for everyday wear. Features premium leather upper.",
        price: 85.00,
        imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
        category: "Footwear",
        stock: 40
    },
    {
        title: "Performance Running Shoes",
        description: "Lightweight foam cushioning for marathon running. Superior grip and breathability.",
        price: 110.00,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
        category: "Footwear",
        stock: 30
    },
    {
        title: "Mechanical Gaming Keyboard",
        description: "RGB backlit mechanical keyboard with tactile switches and customizable macros.",
        price: 129.00,
        imageUrl: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
        category: "Gadgets",
        stock: 40
    },
    {
        title: "Smart Watch Ultra",
        description: "Rugged design, long battery life, and advanced health sensors for explorers.",
        price: 799.00,
        imageUrl: "https://images.unsplash.com/photo-1544117518-30df57803e4b?auto=format&fit=crop&q=80&w=800",
        category: "Gadgets",
        stock: 18
    },
    {
        title: "Google Pixel 8 Pro",
        description: "The most advanced Pixel camera yet, with an all-day battery and specialized AI features.",
        price: 999.00,
        imageUrl: "https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800",
        category: "Mobiles",
        stock: 20
    },
    {
        title: "OnePlus 12",
        description: "Smooth Beyond Belief. Snapdragon 8 Gen 3, 4th Gen Hasselblad Camera, and 5400mAh battery.",
        price: 799.00,
        imageUrl: "https://images.unsplash.com/photo-1709418354316-64670003cb06?auto=format&fit=crop&q=80&w=800",
        category: "Mobiles",
        stock: 15
    },
    {
        title: "Silk Embroidered Saree",
        description: "Exquisite hand-embroidered silk saree, perfect for weddings and traditional celebrations.",
        price: 249.99,
        imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800",
        category: "Dresses",
        stock: 8
    },
    {
        title: "Men's Luxury Suit",
        description: "Tailored slim-fit 3-piece suit in dark charcoal. Premium Italian wool blend.",
        price: 299.00,
        imageUrl: "https://images.unsplash.com/photo-1594932224828-b4b05a832fe3?auto=format&fit=crop&q=80&w=800",
        category: "Dresses",
        stock: 12
    },
    {
        title: "Denim Trucker Jacket",
        description: "Classic rugged denim jacket with sherpa lining for added warmth and style.",
        price: 89.00,
        imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800",
        category: "Dresses",
        stock: 25
    },
    {
        title: "4K Mirrorless Camera",
        description: "Capture stunning 4K video and 24MP photos with this compact mirrorless camera system.",
        price: 899.00,
        imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
        category: "Gadgets",
        stock: 10
    },
    {
        title: "Wireless Ergo Mouse",
        description: "Vertical ergonomic mouse designed to reduce wrist strain and improve productivity.",
        price: 59.99,
        imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800",
        category: "Gadgets",
        stock: 45
    },
    {
        title: "Double-Door Refrigerator",
        description: "Spacious 450L refrigerator with convertible freezer and smart inverter technology.",
        price: 749.00,
        imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
        category: "Home Appliances",
        stock: 8
    },
    {
        title: "Convection Microwave",
        description: "Multi-functional 28L microwave oven for baking, grilling, and faster cooking.",
        price: 189.00,
        imageUrl: "https://images.unsplash.com/photo-1585659333124-74c6b15ef3ed?auto=format&fit=crop&q=80&w=800",
        category: "Home Appliances",
        stock: 15
    },
    {
        title: "Air Purifier Pro",
        description: "HEPA filter air purifier with real-time AQI display and 360-degree intake system.",
        price: 159.00,
        imageUrl: "https://images.unsplash.com/photo-1585771724684-252702b64428?auto=format&fit=crop&q=80&w=800",
        category: "Home Appliances",
        stock: 22
    },
    {
        title: "Leather Chelsea Boots",
        description: "Timeless suede Chelsea boots with pull tabs and cushioned insoles for all-day comfort.",
        price: 125.00,
        imageUrl: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=800",
        category: "Footwear",
        stock: 18
    },
    {
        title: "High-Top Canvas Shoes",
        description: "Classic high-top canvas sneakers in vibrant red. Durable and street-ready.",
        price: 65.00,
        imageUrl: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800",
        category: "Footwear",
        stock: 30
    },
    {
        title: "Gold Link Necklace",
        description: "18K gold-plated chunky link necklace. The perfect statement piece for any outfit.",
        price: 49.00,
        imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
        category: "Accessories",
        stock: 20
    },
    {
        title: "Woolen Scarf",
        description: "Soft cashmere-blend scarf in a classic plaid pattern. Warmth meets elegance.",
        price: 35.00,
        imageUrl: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=800",
        category: "Accessories",
        stock: 40
    }
];

const seedDB = async () => {
    try {
        await connectDB();
        await Product.deleteMany({});
        console.log("Existing products removed.");
        
        await Product.insertMany(sampleProducts);
        console.log("Sample products added successfully!");
        
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error}`);
        process.exit(1);
    }
};

seedDB();
