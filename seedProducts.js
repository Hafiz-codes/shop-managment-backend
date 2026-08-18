const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./src/Models/prooduct");

const products = [
  { name: "Bajra", category: "bajra", price: 250, stock: 20 },
  { name: "Manzoor-e-Khas Silver", category: "chawal", price: 350, stock: 15 },
  { name: "Sella NR", category: "chawal", price: 300, stock: 20 },
  { name: "Rizq Sella", category: "chawal", price: 320, stock: 10 },
  { name: "Pearl Tota", category: "chawal", price: 280, stock: 25 },
  { name: "Al-Sakha", category: "chawal", price: 300, stock: 18 },
  { name: "Almeer Basmati", category: "chawal", price: 400, stock: 12 },
  { name: "Mota Chawal", category: "chawal", price: 250, stock: 30 },
  { name: "Taj Mehal Short Green", category: "chawal", price: 320, stock: 15 },
  { name: "Basmati Collar", category: "chawal", price: 380, stock: 10 },
  { name: "Dagi Chand C-9", category: "chawal", price: 350, stock: 14 },
  { name: "Shehzadi Gold Basmati", category: "chawal", price: 450, stock: 10 },
  { name: "Basmati Crystal", category: "chawal", price: 420, stock: 12 },
  { name: "Basmati Uraan", category: "chawal", price: 400, stock: 15 },
  { name: "NRM B-1", category: "chawal", price: 330, stock: 20 },
  { name: "Almeerah Basmati", category: "chawal", price: 410, stock: 10 },
  { name: "Badar Silver", category: "chawal", price: 340, stock: 15 },
  { name: "Basmati Chiragh", category: "chawal", price: 390, stock: 10 },
  { name: "Gulnoor Short Green", category: "chawal", price: 310, stock: 18 },
  { name: "Yaqoot Basmati", category: "chawal", price: 430, stock: 10 },
  { name: "Sultan Gold 20kgs", category: "chawal", price: 500, stock: 8 },
  { name: "Daagi Sultan Gold", category: "chawal", price: 450, stock: 10 },
  { name: "Sella Summer", category: "chawal", price: 330, stock: 20 },
  { name: "Tohfa Rizq Sella", category: "chawal", price: 350, stock: 15 },
  { name: "Dagi Tota Panda", category: "chawal", price: 300, stock: 18 },
  { name: "Haakim Sella", category: "chawal", price: 360, stock: 12 },
  { name: "Tota Afghani Pulao", category: "chawal", price: 380, stock: 10 },
  { name: "Summer Sella (K)", category: "chawal", price: 340, stock: 15 },
  { name: "Chakoor Basmati", category: "chawal", price: 420, stock: 10 },
  { name: "B-2", category: "chawal", price: 300, stock: 20 },
  { name: "Ajmal Gold Sella", category: "chawal", price: 390, stock: 12 },
  { name: "Daagi Bemisaal", category: "chawal", price: 400, stock: 10 },
  { name: "Royal Gold Sella", category: "chawal", price: 410, stock: 10 },
  { name: "Basmati Wagha Gate", category: "chawal", price: 430, stock: 8 },
  { name: "Sufi Badshah", category: "chawal", price: 360, stock: 15 },
  { name: "Roshan Tota", category: "chawal", price: 300, stock: 20 },
  { name: "Basmati Narala", category: "chawal", price: 400, stock: 10 },
  { name: "Basson Mor Brand", category: "besan", price: 280, stock: 20 },
  { name: "Lobia Kapsool", category: "lobia", price: 300, stock: 15 },
  { name: "Lobia Lal Chitri", category: "lobia", price: 320, stock: 12 },
  { name: "DDS Lobia", category: "lobia", price: 310, stock: 15 },
  { name: "Lobia Bareek", category: "lobia", price: 290, stock: 18 },
  { name: "Bareek Chana", category: "chana", price: 280, stock: 20 },
  { name: "Kala Channa", category: "chana", price: 300, stock: 15 },
  { name: "Chana Mota 9mm", category: "chana", price: 320, stock: 12 },
  { name: "Masar Daal", category: "dal", price: 350, stock: 15 },
  { name: "Masoor Salam", category: "dal", price: 360, stock: 12 },
  { name: "Daal Mash Super 8", category: "dal", price: 400, stock: 10 },
  { name: "Daal Chana Medium", category: "dal", price: 330, stock: 15 },
  { name: "Gurr", category: "gur", price: 300, stock: 20 },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Existing products remove
    await Product.deleteMany({});

    // All products insert
    await Product.insertMany(products);

    console.log(`${products.length} products added successfully`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error);
    process.exit(1);
  }
};

seedProducts();