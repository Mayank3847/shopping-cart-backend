const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Item = require('./models/Item');

// Load environment variables
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Categorized items data
const items = [
  // ELECTRONICS CATEGORY
  {
    name: "iPhone 15 Pro Max",
    price: 1199.99,
    description: "256GB, Titanium Blue, A17 Pro chip",
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400",
    category: "Electronics"
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    price: 1299.99,
    description: "512GB, Titanium Gray, S Pen included",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
    category: "Electronics"
  },
  {
    name: "AirPods Pro (2nd Gen)",
    price: 249.99,
    description: "Active Noise Cancellation, USB-C",
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400",
    category: "Electronics"
  },
  {
    name: "Apple Watch Series 9",
    price: 429.99,
    description: "45mm, GPS + Cellular, Midnight Aluminum",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400",
    category: "Electronics"
  },
  {
    name: "Sony WH-1000XM5",
    price: 399.99,
    description: "Premium noise-cancelling headphones",
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400",
    category: "Electronics"
  },
  {
    name: "Bose SoundLink Revolve+",
    price: 329.99,
    description: "Portable Bluetooth speaker, 360° sound",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    category: "Electronics"
  },

  // COMPUTING CATEGORY
  {
    name: "MacBook Pro 16-inch",
    price: 2499.99,
    description: "M3 Max chip, 36GB RAM, 1TB SSD",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    category: "Computing"
  },
  {
    name: "Dell XPS 15",
    price: 1899.99,
    description: "Intel i9, 32GB RAM, RTX 4060, OLED",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400",
    category: "Computing"
  },
  {
    name: "iPad Air M2",
    price: 799.99,
    description: "11-inch, 256GB, Space Gray",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    category: "Computing"
  },
  {
    name: "LG 27-inch 4K Monitor",
    price: 449.99,
    description: "IPS panel, HDR10, USB-C, 60Hz",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
    category: "Computing"
  },
  {
    name: "Logitech MX Master 3S",
    price: 99.99,
    description: "Wireless mouse, ergonomic, 8K DPI",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    category: "Computing"
  },
  {
    name: "Mechanical Keyboard RGB",
    price: 149.99,
    description: "Cherry MX switches, RGB backlight, wireless",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400",
    category: "Computing"
  },
  {
    name: "Samsung T7 SSD 2TB",
    price: 199.99,
    description: "Portable SSD, USB 3.2, 1050MB/s",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400",
    category: "Computing"
  },

  // GAMING CATEGORY
  {
    name: "PlayStation 5",
    price: 499.99,
    description: "Disc version, 825GB SSD, DualSense controller",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400",
    category: "Gaming"
  },
  {
    name: "Nintendo Switch OLED",
    price: 349.99,
    description: "7-inch OLED screen, 64GB storage",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400",
    category: "Gaming"
  },
  {
    name: "Xbox Series X",
    price: 499.99,
    description: "1TB SSD, 4K gaming, 120fps",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400",
    category: "Gaming"
  },
  {
    name: "Razer DeathAdder V3",
    price: 69.99,
    description: "Gaming mouse, 30K DPI, lightweight",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    category: "Gaming"
  },
  {
    name: "Gaming Headset RGB",
    price: 89.99,
    description: "7.1 surround sound, noise cancelling mic",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400",
    category: "Gaming"
  },

  // FASHION CATEGORY
  {
    name: "Nike Air Max 270",
    price: 159.99,
    description: "Men's running shoes, breathable mesh",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Fashion"
  },
  {
    name: "Ray-Ban Aviator Sunglasses",
    price: 179.99,
    description: "Classic gold frame, polarized lenses",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400",
    category: "Fashion"
  },
  {
    name: "Leather Backpack",
    price: 129.99,
    description: "Vintage brown leather, laptop compartment",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    category: "Fashion"
  },
  {
    name: "Smartwatch Band Leather",
    price: 49.99,
    description: "Premium leather strap for Apple Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: "Fashion"
  },

  // HOME & KITCHEN CATEGORY
  {
    name: "Dyson V15 Detect",
    price: 749.99,
    description: "Cordless vacuum, laser dust detection",
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400",
    category: "Home & Kitchen"
  },
  {
    name: "Instant Pot Duo 7-in-1",
    price: 99.99,
    description: "Electric pressure cooker, 6 quart",
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400",
    category: "Home & Kitchen"
  },
  {
    name: "Nespresso Coffee Maker",
    price: 179.99,
    description: "Espresso machine with milk frother",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
    category: "Home & Kitchen"
  },

  // SMART HOME CATEGORY
  {
    name: "Ring Video Doorbell Pro",
    price: 249.99,
    description: "1080p HD video, motion detection, two-way talk",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=400",
    category: "Smart Home"
  },
  {
    name: "Amazon Echo Dot (5th Gen)",
    price: 49.99,
    description: "Smart speaker with Alexa, improved audio",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=400",
    category: "Smart Home"
  },
  {
    name: "Philips Hue Starter Kit",
    price: 199.99,
    description: "Smart LED bulbs, color changing, 4-pack",
    image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400",
    category: "Smart Home"
  }
];

// Seed function
const seedItems = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing items
    await Item.deleteMany({});
    console.log('✅ Cleared existing items');

    // Insert new items
    await Item.insertMany(items);
    console.log(`✅ Successfully added ${items.length} items to database`);

    // Show category breakdown
    const categories = {};
    items.forEach(item => {
      categories[item.category] = (categories[item.category] || 0) + 1;
    });
    
    console.log('\n📊 Items by category:');
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count} items`);
    });

    // Close connection
    mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding items:', error);
    process.exit(1);
  }
};

// Run seed
seedItems();