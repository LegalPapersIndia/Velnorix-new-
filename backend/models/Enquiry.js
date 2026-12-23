import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["contact", "security"], required: true },

    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: "" },
    company: { type: String, trim: true, default: "" },

    // contact form: enquiry type, security form: service needed
    subject: { type: String, trim: true, default: "" },
    personnel: { type: Number, min: 1 },
    location: { type: String, trim: true, default: "" },
    message: { type: String, trim: true, default: "", maxlength: 2000 },

    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
    notes: { type: String, trim: true, default: "", maxlength: 2000 },
  },
  { timestamps: true }
);

enquirySchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Enquiry", enquirySchema);