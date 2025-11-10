const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

// Load env vars
dotenv.config();

// Sample products data
const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless Bluetooth headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 79.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    brand: 'SoundMax',
    stock: 50,
    rating: 4.5,
    numReviews: 120,
    features: [
      'Active noise cancellation',
      '30-hour battery life',
      'Bluetooth 5.0',
      'Comfortable over-ear design',
      'Built-in microphone'
    ]
  },
  {
    name: 'Smartphone 128GB',
    description: 'Latest generation smartphone with powerful processor, high-resolution camera, and all-day battery. Perfect for work and entertainment.',
    price: 699.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    brand: 'TechPhone',
    stock: 30,
    rating: 4.7,
    numReviews: 250,
    features: [
      '128GB storage',
      '48MP camera',
      '6.5 inch display',
      'Fast charging',
      '5G compatible'
    ]
  },
  {
    name: 'Laptop 15.6" Intel Core i7',
    description: 'Powerful laptop for work and gaming. Features Intel Core i7 processor, 16GB RAM, and 512GB SSD. Ideal for professionals and students.',
    price: 1299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    brand: 'TechPro',
    stock: 25,
    rating: 4.6,
    numReviews: 180,
    features: [
      'Intel Core i7 processor',
      '16GB RAM',
      '512GB SSD',
      '15.6" Full HD display',
      'Backlit keyboard'
    ]
  },
  {
    name: 'Running Shoes',
    description: 'Comfortable running shoes with cushioned sole and breathable mesh upper. Perfect for daily workouts and long runs.',
    price: 89.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    brand: 'SportFit',
    stock: 100,
    rating: 4.4,
    numReviews: 95,
    features: [
      'Cushioned sole',
      'Breathable mesh',
      'Lightweight design',
      'Durable construction',
      'Multiple color options'
    ]
  },
  {
    name: 'Leather Jacket',
    description: 'Classic leather jacket with modern design. Made from genuine leather with comfortable fit. Perfect for any occasion.',
    price: 199.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    brand: 'StyleCo',
    stock: 40,
    rating: 4.3,
    numReviews: 65,
    features: [
      'Genuine leather',
      'Classic design',
      'Multiple sizes',
      'Durable zippers',
      'Comfortable fit'
    ]
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe. Brews up to 12 cups and keeps coffee hot for hours. Perfect for coffee enthusiasts.',
    price: 79.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500',
    brand: 'BrewMaster',
    stock: 60,
    rating: 4.5,
    numReviews: 140,
    features: [
      '12-cup capacity',
      'Programmable timer',
      'Thermal carafe',
      'Auto shut-off',
      'Easy to clean'
    ]
  },
  {
    name: 'Stand Mixer',
    description: 'Professional stand mixer with multiple attachments. Perfect for baking enthusiasts. Includes dough hook, whisk, and paddle attachments.',
    price: 349.99,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1556912173-46c22dd9cb7a?w=500',
    brand: 'KitchenPro',
    stock: 35,
    rating: 4.8,
    numReviews: 200,
    features: [
      '5-quart capacity',
      'Multiple attachments',
      '10 speed settings',
      'Durable construction',
      'Easy to use'
    ]
  },
  {
    name: 'Desk Chair Ergonomic',
    description: 'Ergonomic desk chair with lumbar support and adjustable height. Perfect for home office or workspace. Provides comfort during long work sessions.',
    price: 249.99,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    brand: 'ComfortSeat',
    stock: 45,
    rating: 4.6,
    numReviews: 110,
    features: [
      'Lumbar support',
      'Adjustable height',
      '360-degree swivel',
      'Comfortable padding',
      'Modern design'
    ]
  },
  {
    name: 'Bookshelf 5-Tier',
    description: 'Modern 5-tier bookshelf made from sturdy wood. Perfect for organizing books, decor, and storage. Easy to assemble.',
    price: 129.99,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a42a?w=500',
    brand: 'HomeDesign',
    stock: 55,
    rating: 4.4,
    numReviews: 85,
    features: [
      '5 tiers',
      'Sturdy construction',
      'Easy assembly',
      'Multiple uses',
      'Modern design'
    ]
  },
  {
    name: 'Yoga Mat',
    description: 'Premium yoga mat with non-slip surface. Extra thick for comfort and support. Perfect for yoga, pilates, and workouts.',
    price: 39.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    brand: 'FlexFit',
    stock: 80,
    rating: 4.7,
    numReviews: 160,
    features: [
      'Non-slip surface',
      'Extra thick',
      'Easy to clean',
      'Lightweight',
      'Durable material'
    ]
  },
  {
    name: 'Dumbbell Set',
    description: 'Adjustable dumbbell set with multiple weight options. Perfect for home workouts. Includes storage rack and instruction manual.',
    price: 149.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
    brand: 'FitMax',
    stock: 40,
    rating: 4.5,
    numReviews: 75,
    features: [
      'Adjustable weights',
      'Multiple options',
      'Storage rack included',
      'Durable construction',
      'Easy to use'
    ]
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with long battery life. Perfect for work and gaming. Features precise tracking and comfortable design.',
    price: 29.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    brand: 'ClickTech',
    stock: 120,
    rating: 4.6,
    numReviews: 300,
    features: [
      'Wireless connectivity',
      'Long battery life',
      'Ergonomic design',
      'Precise tracking',
      'Multiple buttons'
    ]
  }
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB Connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert products
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();

