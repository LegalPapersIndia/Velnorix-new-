import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const sample = [
  { slug: "almonds", name: "Premium Almonds", category: "Nuts", price: 450, weight: "500 g", featured: true, description: "Crunchy, rich and naturally sweet almonds, ideal for daily snacking." },
  { slug: "cashews", name: "Whole Cashews", category: "Nuts", price: 550, weight: "500 g", featured: true, description: "Creamy, buttery whole cashews for snacking, sweets and cooking." },
  { slug: "walnuts", name: "Walnut Kernels", category: "Nuts", price: 600, weight: "500 g", featured: true, description: "Crisp walnut halves with a mild, earthy taste, great with breakfast." },
  { slug: "pistachios", name: "Roasted Pistachios", category: "Nuts", price: 750, weight: "500 g", featured: true, description: "Lightly roasted pistachios, a favourite for gifting and festive treats." },
  { slug: "raisins", name: "Golden Raisins", category: "Dried Fruits", price: 220, weight: "500 g", description: "Soft, sweet and juicy raisins, perfect for desserts and snacking." },
  { slug: "figs", name: "Dried Figs (Anjeer)", category: "Dried Fruits", price: 650, weight: "500 g", description: "Naturally sweet dried figs with a soft, chewy texture." },
  { slug: "dates", name: "Premium Dates", category: "Dried Fruits", price: 300, weight: "500 g", description: "Soft, rich and caramel-like dates for every season." },
  { slug: "apricots", name: "Dried Apricots", category: "Dried Fruits", price: 480, weight: "500 g", description: "Tangy-sweet dried apricots, great as a snack or in desserts." },
  { slug: "makhana", name: "Roasted Makhana", category: "Seeds & Makhana", price: 400, weight: "250 g", description: "Light, crunchy fox nuts, a popular healthy evening snack." },
  { slug: "pumpkin-seeds", name: "Pumpkin Seeds", category: "Seeds & Makhana", price: 350, weight: "250 g", description: "Crunchy green pumpkin seeds for salads, snacking and breakfast bowls." },
  { slug: "sunflower-seeds", name: "Sunflower Seeds", category: "Seeds & Makhana", price: 280, weight: "250 g", description: "Mild, nutty sunflower seeds, easy to add to any meal." },
  { slug: "mixed", name: "Mixed Dry Fruits", category: "Mixes & Gift Packs", price: 520, weight: "500 g", description: "A balanced mix of almonds, cashews, raisins, pistachios and walnuts." },
  { slug: "gift-box", name: "Premium Gift Box", category: "Mixes & Gift Packs", price: 1200, weight: "1 kg", description: "An assorted dry fruits gift box, ideal for festivals and special occasions." },
];

const run = async () => {
  try {
    await connectDB();
    console.log("Database:", mongoose.connection.name);

    if (mongoose.connection.name === "inp-website") {
      console.error("Refusing to run: this is the OLD Innovative database.");
      process.exit(1);
    }

    const existing = await Product.countDocuments();
    if (existing > 0) {
      console.log(`Products already exist (${existing}). Skipping seed.`);
    } else {
      // Ek ek karke, taaki createdAt ka order bana rahe
      for (const item of sample) {
        await Product.create(item);
      }
      console.log(`${sample.length} sample products inserted.`);
    }
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

run();