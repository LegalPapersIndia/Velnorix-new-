import mongoose from "mongoose";

const cvSchema = new mongoose.Schema(
  {
    publicId: { type: String, required: true },
    originalName: { type: String, default: "" },
    mimeType: { type: String, default: "" },
    size: { type: Number, default: 0 },
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    // job detail page se aaye to job ki details (snapshot, job delete ho jaye tab bhi dikhe)
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", default: null },
    jobTitle: { type: String, default: "" },
    jobSlug: { type: String, default: "" },
    jobCountry: { type: String, default: "" },

    source: { type: String, enum: ["job", "recruitment"], default: "recruitment" },

    position: { type: String, trim: true, default: "" },
    category: { type: String, trim: true, default: "" },

    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: "" },
    experience: { type: String, trim: true, default: "" },
    preferredLocation: { type: String, trim: true, default: "" },
    message: { type: String, trim: true, default: "", maxlength: 1500 },

    cv: { type: cvSchema, default: null },
    consent: { type: Boolean, required: true },

    status: {
      type: String,
      enum: ["new", "contacted", "shortlisted", "rejected"],
      default: "new",
    },
    notes: { type: String, trim: true, default: "", maxlength: 2000 },
  },
  { timestamps: true }
);

applicationSchema.index({ status: 1, createdAt: -1 });
applicationSchema.index({ job: 1 });

export default mongoose.model("Application", applicationSchema);