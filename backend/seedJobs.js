import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Job from "./models/Job.js";
import { makeUniqueSlug } from "./utils/slug.js";

dotenv.config();

const sample = [
  {
    title: "Urgent Requirement for Jordan",
    country: "Jordan",
    currency: "JD",
    isUrgent: true,
    highlights: ["2-Year Renewable Visa"],
    positions: [
      { title: "Mason", salaryMin: 600, salaryMax: 800 },
      { title: "Carpenter", salaryMin: 600, salaryMax: 800 },
      { title: "Helper (Construction)", salaryMin: 500, salaryMax: 600 },
      { title: "Furniture Carpenter", salaryMin: 600, salaryMax: 800 },
      { title: "Cab Driver", salaryMin: 500, salaryMax: 600, note: "Must have 2-year old license" },
      { title: "Packing Helper (Food Packing)", salaryMin: 450, salaryMax: 600 },
    ],
    benefits: [
      "Duty hours: 8 hours/day",
      "Free food (Veg & Non-Veg)",
      "Free accommodation",
      "Free transport",
      "2-year renewable visa",
      "One day off per week",
    ],
    contactPhone: "+91 7719478948",
    applyNote: "Send your CV / contact us today!",
  },
  {
    title: "Urgently Required for Albania",
    country: "Albania",
    currency: "EURO",
    isUrgent: true,
    highlights: ["150+ Vacancies", "Immediate Departure", "1+1 Year Visa"],
    positions: [
      { title: "Warehouse Helper", salaryMin: 600, salaryMax: 700 },
      { title: "Storekeeper (Cloth)", salaryMin: 700, salaryMax: 900 },
      { title: "Mushroom Packer", salaryMin: 600, salaryMax: 700 },
    ],
    benefits: [
      "Duty hours: 8 hours/day",
      "Free accommodation",
      "Duty time meal provided",
      "Free transportation",
      "1+1 year renewable visa",
      "One day off per week (weekly off)",
    ],
    requiredDocuments: [
      "CV / Resume",
      "Passport (front & back)",
      "Digital photograph",
      "PAN card",
      "Aadhaar card",
      "Qualification certificate",
    ],
    contactPhone: "+91 7719478948",
    contactEmail: "velnorixmanpower@gmail.com",
    applyNote: "Send your complete documents via email or WhatsApp.",
  },
  {
    title: "Urgently Hiring at Sweet Bakery Dubai",
    country: "UAE",
    employer: "Sweet Bakery Dubai",
    currency: "AED",
    highlights: ["2 Years Visa"],
    positions: [
      { title: "Cashier", vacancies: 2, salaryMin: 2000, salaryMax: 2000 },
      { title: "Salesman", vacancies: 2, salaryMin: 1700, salaryMax: 1700 },
      { title: "Helper", vacancies: 1, salaryMin: 1500, salaryMax: 1500 },
      { title: "Sweet Maker", vacancies: 1, salaryMin: 2000, salaryMax: 2500, note: "Depending on experience" },
      { title: "Shawarma / Burger Maker", salaryMin: 1800, salaryMax: 1800 },
    ],
    benefits: [
      "11 hours duty",
      "Free accommodation",
      "Free transportation",
      "Medical",
      "Uniform",
      "Insurance",
      "2 years visa",
      "Food provided",
    ],
    applyNote: "Interested candidates send CV.",
  },
];

const run = async () => {
  try {
    await connectDB();
    console.log("Database:", mongoose.connection.name);

    if (mongoose.connection.name === "inp-website") {
      console.error("Refusing to run: this is the OLD Innovative database.");
      process.exit(1);
    }

    const existing = await Job.countDocuments();
    if (existing > 0) {
      console.log(`Jobs already exist (${existing}). Skipping seed.`);
    } else {
      for (const item of sample) {
        const slug = await makeUniqueSlug(Job, item.title, null, "job");
        await Job.create({ ...item, slug, status: "draft" });
      }
      console.log(`${sample.length} sample jobs inserted as DRAFT (hidden from website).`);
    }
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

run();