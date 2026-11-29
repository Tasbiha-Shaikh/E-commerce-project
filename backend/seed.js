const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// 1. Connect to MongoDB (Make sure your .env file has MONGO_URI set)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected for Seeding'))
  .catch(err => console.log('❌ Connection Error:', err));

// 2. Create a sample schema (Replace this with your actual Product schema)
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});

const Product = mongoose.model('Product', productSchema);

// 3. Sample data
const sampleProducts = [
  { name: "T-Shirt", price: 19.99, description: "A cool t-shirt" },
  { name: "Shoes", price: 49.99, description: "Running shoes" }
];

// 4. Insert data and close connection
const seedDB = async () => {
  try {
    await Product.deleteMany({}); // Clears existing products first
    await Product.insertMany(sampleProducts);
    console.log('✅ Data seeded successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.log('❌ Error seeding data:', error);
    mongoose.connection.close();
  }
};

seedDB();