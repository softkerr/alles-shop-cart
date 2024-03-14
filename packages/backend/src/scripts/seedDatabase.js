require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const products = [
  {
    name: 'AllesGut Color Waschmittel',
    description: 'Hochkonzentriertes Colorwaschmittel für strahlende Farben. Schützt vor Verfärbungen und erhält die Leuchtkraft Ihrer bunten Wäsche.',
    price: 12.99,
    volume: '2L (40 Waschladungen)',
    category: 'color',
    stock: 150,
    discount: {
      percentage: 0,
      active: false,
    },
    ratings: {
      average: 4.5,
      count: 234,
    },
  },
  {
    name: 'AllesGut Universal Waschmittel',
    description: 'Das universelle Waschmittel für alle Temperaturen. Kraftvolle Reinigung bei 20-95°C. Ideal für weiße und bunte Wäsche.',
    price: 14.99,
    volume: '2.5L (50 Waschladungen)',
    category: 'universal',
    stock: 200,
    discount: {
      percentage: 10,
      active: true,
    },
    ratings: {
      average: 4.7,
      count: 456,
    },
  },
  {
    name: 'AllesGut Sensitiv',
    description: 'Für empfindliche Haut entwickelt. Dermatologisch getestet, ohne Parfüm und Farbstoffe. Sanft zur Haut, stark gegen Flecken.',
    price: 15.99,
    volume: '1.5L (30 Waschladungen)',
    category: 'sensitive',
    stock: 100,
    discount: {
      percentage: 0,
      active: false,
    },
    ratings: {
      average: 4.8,
      count: 189,
    },
  },
  {
    name: 'AllesGut Fleckentferner',
    description: 'Kraftvoller Fleckentferner für hartnäckige Verschmutzungen. Wirkt effektiv bei Öl, Rotwein, Gras und mehr.',
    price: 7.99,
    volume: '500ml',
    category: 'stain-remover',
    stock: 180,
    discount: {
      percentage: 0,
      active: false,
    },
    ratings: {
      average: 4.4,
      count: 145,
    },
  },
  {
    name: 'AllesGut Weichspüler Frühling',
    description: 'Macht Ihre Wäsche angenehm weich und verleiht einen frischen Frühlingsduft. Reduziert statische Aufladung.',
    price: 5.99,
    volume: '1L (40 Waschladungen)',
    category: 'softener',
    stock: 220,
    discount: {
      percentage: 15,
      active: true,
    },
    ratings: {
      average: 4.6,
      count: 312,
    },
  },
  {
    name: 'AllesGut Sport Waschmittel',
    description: 'Speziell für Sportkleidung entwickelt. Entfernt Schweiß und Gerüche effektiv. Schont technische Fasern.',
    price: 13.99,
    volume: '1.5L (30 Waschladungen)',
    category: 'sport',
    stock: 95,
    discount: {
      percentage: 0,
      active: false,
    },
    ratings: {
      average: 4.5,
      count: 167,
    },
  },
  {
    name: 'AllesGut Vollwaschmittel Pulver',
    description: 'Klassisches Vollwaschmittel in Pulverform. Besonders kraftvoll gegen hartnäckige Flecken. Für weiße Wäsche.',
    price: 11.99,
    volume: '2kg (40 Waschladungen)',
    category: 'universal',
    stock: 140,
    discount: {
      percentage: 0,
      active: false,
    },
    ratings: {
      average: 4.3,
      count: 98,
    },
  },
  {
    name: 'AllesGut Weichspüler Lavendel',
    description: 'Beruhigender Lavendelduft für Ihre Wäsche. Macht Fasern geschmeidig und reduziert Knitterbildung.',
    price: 5.99,
    volume: '1L (40 Waschladungen)',
    category: 'softener',
    stock: 175,
    discount: {
      percentage: 15,
      active: true,
    },
    ratings: {
      average: 4.7,
      count: 278,
    },
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');
    
    // Insert new products
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ Inserted ${insertedProducts.length} products`);
    
    console.log('\n📦 Sample products:');
    insertedProducts.forEach(product => {
      console.log(`  - ${product.name} (€${product.price}) - Stock: ${product.stock}`);
    });
    
    console.log('\n✨ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
