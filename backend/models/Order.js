import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    weight: { type: String, default: "" },
    qty: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    items: {
      type: [itemSchema],
      validate: [(v) => v.length > 0, "Order must have at least one item"],
    },
    total: { type: Number, required: true, min: 0 },

    customerName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true },
    address: { type: String, trim: true, default: "", maxlength: 500 },

    status: {
      type: String,
      enum: ["new", "confirmed", "delivered", "cancelled"],
      default: "new",
    },
    notes: { type: String, trim: true, default: "", maxlength: 2000 },
  },
  { timestamps: true }
);

orderSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Order", orderSchema);