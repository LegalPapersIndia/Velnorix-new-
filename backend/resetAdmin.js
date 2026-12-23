import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Admin from "./models/Admin.js";

dotenv.config();

const resetAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Please set ADMIN_EMAIL and ADMIN_PASSWORD in .env");
    process.exit(1);
  }

  if (ADMIN_PASSWORD.length < 8) {
    console.error("ADMIN_PASSWORD must be at least 8 characters");
    process.exit(1);
  }

  try {
    await connectDB();
    console.log("Database:", mongoose.connection.name);

    // Safety: purane Innovative client ka database kabhi touch nahi karna
    if (mongoose.connection.name === "inp-website") {
      console.error(
        "Refusing to run: this is the OLD Innovative database. Change MONGO_URI to your new velnorix database."
      );
      process.exit(1);
    }

    const email = ADMIN_EMAIL.toLowerCase().trim();
    let admin = await Admin.findOne({ email });

    if (admin) {
      admin.password = ADMIN_PASSWORD; // pre-save hook hash kar dega
      if (ADMIN_NAME) admin.name = ADMIN_NAME;
      await admin.save();
      console.log("Password reset for:", admin.email);
    } else {
      admin = await Admin.create({
        name: ADMIN_NAME || "Admin",
        email,
        password: ADMIN_PASSWORD,
      });
      console.log("Admin created:", admin.email);
    }
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

resetAdmin();