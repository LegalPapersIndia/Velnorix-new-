import dotenv from "dotenv";
import mongoose from "mongoose";
import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";
import connectDB from "./config/db.js";
import cloudinaryConnect from "./config/cloudinary.js";
import Product from "./models/Product.js";
import { makeUniqueSlug } from "./utils/slug.js";
import { deleteFromCloudinary } from "./utils/cloudinary.utils.js";

dotenv.config();

console.log("Node Arguments:", process.argv);

const APPLY = process.argv.includes("--apply");

console.log("APPLY MODE:", APPLY);
const KEEP_SAMPLES = process.argv.includes("--keep-samples");

const GRAM = "Per gram";
const KG = "Per kg";
const PIECE = "Per piece";

const p = (category, name, price, weight, description, featured = false) => ({
  category,
  name,
  price,
  weight,
  description,
  featured,
});

// Order important hai: Shilajit sabse pehle, website pe isi order mein dikhega
const rateList = [
  // Saffron & Specials
  p("Saffron & Specials", "Shilajit", 30, GRAM, "Shilajit resin, available per gram.", true),
  p("Saffron & Specials", "Kashmiri Kesar", 300, GRAM, "Premium Kashmiri saffron for cooking, sweets, kehwa and daily use. Price per gram.", true),

  // Premium Dry Fruits & Nuts
  p("Premium Dry Fruits & Nuts", "Plain Mamra Giri (Kernels)", 1400, KG, "Plain Mamra almond kernels. Price per kg.", true),
  p("Premium Dry Fruits & Nuts", "Curved Mamra Giri (Kernels)", 1600, KG, "Curved Mamra almond kernels. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Walnut (Kernels)", 1400, KG, "Walnut kernels for snacking, baking and breakfast. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Shahi Snowhite Walnut (Kernels)", 1600, KG, "Shahi snowhite walnut kernels, a premium variety. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Almonds with Shell", 600, KG, "Whole almonds with shell. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Walnut with Shell", 600, KG, "Whole walnuts with shell. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Fig", 1350, KG, "Dried figs (anjeer), naturally sweet and soft. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Cashew", 1650, KG, "Whole cashews for snacking, sweets and cooking. Price per kg."),
  p("Premium Dry Fruits & Nuts", "Pistachio", 1900, KG, "Pistachios, a favourite for snacking and gifting. Price per kg.", true),

  // Healthy Delights
  p("Healthy Delights", "Muesli", 1300, KG, "Healthy muesli for breakfast and snacking. Price per kg."),

  // Natural Essentials
  p("Natural Essentials", "Organic Rose Water", 300, PIECE, "Organic rose water for skin and everyday use."),
  p("Natural Essentials", "Rosemary Essential Oil", 800, PIECE, "Rosemary essential oil."),

  // Cold Pressed Oils
  p("Cold Pressed Oils", "Organic Almond Oil", 500, PIECE, "Organic cold pressed almond oil."),
  p("Cold Pressed Oils", "Organic Walnut Oil", 500, PIECE, "Organic cold pressed walnut oil."),

  // Exotic Dried Fruits
  p("Exotic Dried Fruits", "Cranberry", 1200, KG, "Dried cranberries. Price per kg."),
  p("Exotic Dried Fruits", "Blueberry", 1200, KG, "Dried blueberries. Price per kg."),
  p("Exotic Dried Fruits", "Blackberry", 1200, KG, "Dried blackberries. Price per kg."),
  p("Exotic Dried Fruits", "Cherry", 1200, KG, "Dried cherries. Price per kg."),

  // Honey & Sweet Treats
  p("Honey & Sweet Treats", "Saffron Honey", 900, KG, "Honey infused with saffron. Price per kg."),
  p("Honey & Sweet Treats", "Black Forest Honey", 1600, KG, "Black forest honey. Price per kg."),

  // Kesar Luxury Skincare
  p("Kesar Luxury Skincare", "Kesar Cream", 400, PIECE, "Kesar cream for daily skin care."),
  p("Kesar Luxury Skincare", "Kesar Face Wash", 400, PIECE, "Kesar face wash for everyday cleansing."),
  p("Kesar Luxury Skincare", "Walnut Apricot Scrub", 400, PIECE, "Walnut and apricot face scrub."),
  p("Kesar Luxury Skincare", "Kesar Serum", 1200, PIECE, "Kesar face serum."),
  p("Kesar Luxury Skincare", "Saffron Honey Face Wash", 900, PIECE, "Saffron and honey face wash."),
  p("Kesar Luxury Skincare", "Saffron Soothing Gel", 900, PIECE, "Saffron soothing gel for the skin."),
  p("Kesar Luxury Skincare", "Kesar Lip Balm", 300, PIECE, "Kesar lip balm."),
  p("Kesar Luxury Skincare", "Beetroot Lip Balm", 300, PIECE, "Beetroot lip balm."),

  // Gourmet Treats
  p("Gourmet Treats", "Roasted Almond Chocolate", 500, PIECE, "Chocolate with roasted almonds."),
  p("Gourmet Treats", "Roasted Walnut Chocolate", 500, PIECE, "Chocolate with roasted walnuts."),

  // Kashmiri Special Foods & Spices
  p("Kashmiri Special Foods & Spices", "Kashmiri Red Chilli Powder", 800, KG, "Kashmiri red chilli powder. Price per kg."),
  p("Kashmiri Special Foods & Spices", "Kashmiri Masala Tikki", 300, PIECE, "Kashmiri masala tikki."),
  p("Kashmiri Special Foods & Spices", "Forest Garlic", 1100, KG, "Forest garlic. Price per kg."),
  p("Kashmiri Special Foods & Spices", "Elaichi (Green Cardamom)", 4500, KG, "Green cardamom (elaichi). Price per kg."),
  p("Kashmiri Special Foods & Spices", "Shahi Zeera (Caraway Seeds)", 1200, KG, "Shahi zeera (caraway seeds). Price per kg."),
  p("Kashmiri Special Foods & Spices", "Dalchini (Cinnamon)", 800, KG, "Dalchini (cinnamon). Price per kg."),

  // Kehwa & Herbal Blends
  p("Kehwa & Herbal Blends", "Kehwa Raw & Natural Sugar Free", 350, PIECE, "Raw and natural sugar free kehwa."),
  p("Kehwa & Herbal Blends", "Kehwa Instant Mix", 300, PIECE, "Instant kehwa mix."),
];

// Pehle testing ke liye daale gaye sample products (slug -> naam)
const SAMPLES = {
  almonds: "Premium Almonds",
  cashews: "Whole Cashews",
  walnuts: "Walnut Kernels",
  pistachios: "Roasted Pistachios",
  raisins: "Golden Raisins",
  figs: "Dried Figs (Anjeer)",
  dates: "Premium Dates",
  apricots: "Dried Apricots",
  makhana: "Roasted Makhana",
  "pumpkin-seeds": "Pumpkin Seeds",
  "sunflower-seeds": "Sunflower Seeds",
  mixed: "Mixed Dry Fruits",
  "gift-box": "Premium Gift Box",
};

const run = async () => {
  try {
    await connectDB();
    console.log("\nDatabase:", mongoose.connection.name, "| Host:", mongoose.connection.host);

    if (mongoose.connection.name === "inp-website") {
      console.error("Refusing to run: this is the OLD Innovative database.");
      process.exit(1);
    }

    const existing = await Product.find();
    const byName = new Map(existing.map((x) => [x.name.trim().toLowerCase(), x]));

    const toCreate = [];
    const toUpdate = [];
    for (const item of rateList) {
      const found = byName.get(item.name.toLowerCase());
      if (found) toUpdate.push({ item, doc: found });
      else toCreate.push(item);
    }

    const samplesToRemove = KEEP_SAMPLES
      ? []
      : existing.filter((x) => SAMPLES[x.slug] && SAMPLES[x.slug] === x.name);

    console.log("\n--- PLAN ---");
    console.log(`Sample products to REMOVE: ${samplesToRemove.length}`);
    samplesToRemove.forEach((x) => console.log(`   - ${x.name}`));
    console.log(`New products to ADD: ${toCreate.length}`);
    console.log(`Existing products to UPDATE (rate/unit/category only): ${toUpdate.length}`);
    toUpdate.forEach(({ item }) => console.log(`   - ${item.name}`));
    console.log(`First product on website will be: ${rateList[0].name}`);

    if (!APPLY) {
      console.log("\nDRY RUN: nothing was changed.");
      console.log('To apply, run:  npm run import:rates -- --apply');
      return;
    }

    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(
      `\nThis will change the "${mongoose.connection.name}" database. Type YES to continue: `
    );
    rl.close();
    if (answer.trim() !== "YES") {
      console.log("Cancelled. Nothing was changed.");
      return;
    }

    // 1) Sample products hatao (images ke saath)
    if (samplesToRemove.length > 0) {
      cloudinaryConnect();
      for (const doc of samplesToRemove) {
        await Promise.allSettled(doc.images.map((i) => deleteFromCloudinary(i.publicId)));
        await doc.deleteOne();
      }
      console.log(`Removed ${samplesToRemove.length} sample products.`);
    }

    // 2) Existing ke rates update
    for (const { item, doc } of toUpdate) {
      doc.price = item.price;
      doc.weight = item.weight;
      doc.category = item.category;
      await doc.save();
    }

    // 3) Naye products, ek ek karke (taaki order bana rahe)
    for (const item of toCreate) {
      const slug = await makeUniqueSlug(Product, item.name, null, "product");
      await Product.create({
        ...item,
        slug,
        inStock: true,
        isActive: true,
      });
    }

    console.log(`\nDone. Added ${toCreate.length}, updated ${toUpdate.length}.`);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

run();