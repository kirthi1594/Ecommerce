require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const products = [
  // Electronics
  { name: 'MacBook Pro 14"', description: 'Apple M3 Pro chip, 18GB RAM, 512GB SSD. Professional laptop for power users.', price: 1999.99, category: 'Electronics', brand: 'Apple', stock: 15, images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'] },
  { name: 'Samsung 4K OLED TV 55"', description: '55-inch 4K OLED display with HDR10+ and Dolby Atmos sound.', price: 1299.99, category: 'Electronics', brand: 'Samsung', stock: 8, images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f4af37?w=500'] },
  { name: 'Sony WH-1000XM5 Headphones', description: 'Industry-leading noise cancellation with 30-hour battery life.', price: 349.99, category: 'Electronics', brand: 'Sony', stock: 30, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'] },
  { name: 'iPad Air 5th Gen', description: '10.9-inch Liquid Retina display, M1 chip, USB-C, 5G capable.', price: 749.99, category: 'Electronics', brand: 'Apple', stock: 20, images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500'] },
  // Clothing
  { name: 'Classic White Oxford Shirt', description: 'Premium cotton Oxford shirt, slim fit, perfect for business casual.', price: 59.99, category: 'Clothing', brand: 'Ralph Lauren', stock: 50, images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500'] },
  { name: 'Men\'s Running Shoes', description: 'Lightweight mesh upper with responsive foam midsole for daily runs.', price: 129.99, category: 'Clothing', brand: 'Nike', stock: 40, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'] },
  { name: 'Women\'s Yoga Pants', description: 'High-waist 4-way stretch fabric, moisture-wicking, squat-proof.', price: 79.99, category: 'Clothing', brand: 'Lululemon', stock: 35, images: ['https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500'] },
  { name: 'Denim Jacket', description: 'Classic blue denim jacket with button front and chest pockets.', price: 89.99, category: 'Clothing', brand: 'Levi\'s', stock: 25, images: ['https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500'] },
  // Home & Garden
  { name: 'Instant Pot Duo 7-in-1', description: '6-quart electric pressure cooker, slow cooker, rice cooker, and more.', price: 99.99, category: 'Home & Garden', brand: 'Instant Pot', stock: 22, images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500'] },
  { name: 'Dyson V15 Vacuum', description: 'Cordless vacuum with laser dust detection and 60-minute battery.', price: 749.99, category: 'Home & Garden', brand: 'Dyson', stock: 12, images: ['https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500'] },
  { name: 'Succulent Garden Set', description: 'Collection of 6 assorted succulents in decorative ceramic pots.', price: 34.99, category: 'Home & Garden', brand: 'Green Thumb', stock: 60, images: ['https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500'] },
  { name: 'Coffee Maker with Grinder', description: '12-cup programmable coffee maker with built-in conical burr grinder.', price: 199.99, category: 'Home & Garden', brand: 'Breville', stock: 18, images: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500'] },
  // Sports
  { name: 'Adjustable Dumbbell Set', description: '5-52.5 lbs per dumbbell with quick-change weight selector.', price: 299.99, category: 'Sports', brand: 'Bowflex', stock: 10, images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500'] },
  { name: 'Yoga Mat Premium', description: '6mm thick non-slip yoga mat with alignment lines, eco-friendly TPE.', price: 49.99, category: 'Sports', brand: 'Manduka', stock: 45, images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500'] },
  { name: 'Cycling Helmet', description: 'MIPS technology, 20 vents, adjustable fit system, 300g lightweight.', price: 159.99, category: 'Sports', brand: 'Giro', stock: 28, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500'] },
  { name: 'Basketball - Official Size', description: 'NBA official game ball, genuine leather, size 7 (29.5").', price: 169.99, category: 'Sports', brand: 'Spalding', stock: 33, images: ['https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500'] },
  // Books
  { name: 'The Pragmatic Programmer', description: '20th Anniversary Edition — classic guide to software craftsmanship.', price: 49.99, category: 'Books', brand: 'Addison-Wesley', stock: 100, images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500'] },
  { name: 'Atomic Habits', description: 'An easy and proven way to build good habits and break bad ones.', price: 24.99, category: 'Books', brand: 'Avery', stock: 80, images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500'] },
  { name: 'Clean Code', description: 'A handbook of agile software craftsmanship by Robert C. Martin.', price: 44.99, category: 'Books', brand: 'Prentice Hall', stock: 60, images: ['https://images.unsplash.com/photo-1629904853716-f0bc54eea481?w=500'] },
  { name: 'Dune', description: 'Frank Herbert\'s epic science fiction masterpiece — the original trilogy.', price: 19.99, category: 'Books', brand: 'Ace Books', stock: 90, images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500'] },
];

const seed = async () => {
  await connectDB();

  await Order.deleteMany({});
  await Product.deleteMany({});
  await User.deleteMany({});

  // Create admin
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@ecommerce.com',
    password: 'admin123',
    role: 'admin',
  });

  // Create regular user
  await User.create({
    name: 'Test User',
    email: 'user@ecommerce.com',
    password: 'user123',
    role: 'user',
  });

  await Product.insertMany(products);

  console.log('Seeded successfully!');
  console.log('Admin:  admin@ecommerce.com / admin123');
  console.log('User:   user@ecommerce.com  / user123');

  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
