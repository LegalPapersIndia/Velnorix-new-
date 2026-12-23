import mongoose from "mongoose";

const positionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    vacancies: { type: Number, min: 0 },
    salaryMin: { type: Number, min: 0 },
    salaryMax: { type: Number, min: 0 },
    note: { type: String, trim: true, default: "", maxlength: 150 },
  },
  { _id: false }
);

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: 150,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
      maxlength: 60,
    },
    employer: { type: String, trim: true, default: "", maxlength: 100 },
    description: { type: String, trim: true, default: "", maxlength: 2000 },
    currency: { type: String, trim: true, default: "INR", maxlength: 10 },

    positions: {
      type: [positionSchema],
      validate: [(v) => v.length > 0, "At least one position is required"],
    },

    highlights: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    requiredDocuments: { type: [String], default: [] },

    contactPhone: { type: String, trim: true, default: "" },
    contactEmail: { type: String, trim: true, lowercase: true, default: "" },
    applyNote: { type: String, trim: true, default: "", maxlength: 300 },

    poster: {
      type: new mongoose.Schema(
        {
          url: { type: String, required: true },
          publicId: { type: String, required: true },
        },
        { _id: false }
      ),
      default: null,
    },

    isUrgent: { type: Boolean, default: false },
    lastDate: { type: Date, default: null },
    // open = site pe dikhta hai, closed = band (link pe "closed" dikhta hai), draft = hidden
    status: {
      type: String,
      enum: ["open", "closed", "draft"],
      default: "open",
    },
  },
  { timestamps: true }
);

jobSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Job", jobSchema);