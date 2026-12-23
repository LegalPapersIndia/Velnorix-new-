import mongoose from "mongoose";
import crypto from "crypto";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import {
  str,
  cleanPhone,
  escapeRegex,
  getPaging,
} from "../utils/validators.js";

const STATUSES = ["new", "confirmed", "delivered", "cancelled"];

const bad = (res, message) => res.status(400).json({ success: false, message });
const notFound = (res) =>
  res.status(404).json({ success: false, message: "Order not found" });

const makeOrderNumber = async () => {
  for (let i = 0; i < 5; i += 1) {
    const code = `VDF-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(
      10 + Math.random() * 90
    )}`;
    if (!(await Order.exists({ orderNumber: code }))) return code;
  }
  return `VDF-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
};

// ---------- PUBLIC ----------

// POST /api/orders   { items: [{ id, qty }], name, phone, address }
// Price aur total hamesha database se, browser ke bheje hue price pe bharosa nahi
export const createOrder = async (req, res) => {
  try {
    const customerName = str(req.body.name, 100);
    const phone = cleanPhone(req.body.phone);

    if (!customerName) return bad(res, "Please enter your name");
    if (!phone) return bad(res, "Please enter a valid phone number");

    const rawItems = Array.isArray(req.body.items) ? req.body.items.slice(0, 40) : [];
    const wanted = new Map();

    for (const item of rawItems) {
      const id = str(item?.id, 40);
      const qty = Math.floor(Number(item?.qty));
      if (!mongoose.isValidObjectId(id) || !(qty >= 1)) {
        return bad(res, "Your cart has an invalid item. Please refresh and try again.");
      }
      wanted.set(id, Math.min((wanted.get(id) || 0) + qty, 100));
    }

    if (wanted.size === 0) return bad(res, "Your cart is empty");

    const products = await Product.find({ _id: { $in: [...wanted.keys()] } });
    const byId = new Map(products.map((p) => [String(p._id), p]));

    const unavailable = [];
    const lines = [];

    for (const [id, qty] of wanted) {
      const p = byId.get(id);
      if (!p || !p.isActive || !p.inStock) {
        unavailable.push(p?.name || "An item in your cart");
        continue;
      }
      lines.push({
        product: p._id,
        name: p.name,
        price: p.price,
        weight: p.weight,
        qty,
      });
    }

    if (unavailable.length > 0) {
      return res.status(409).json({
        success: false,
        code: "UNAVAILABLE",
        message: `Not available right now: ${[...new Set(unavailable)].join(", ")}`,
      });
    }

    const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);

    const order = await Order.create({
      orderNumber: await makeOrderNumber(),
      items: lines,
      total,
      customerName,
      phone,
      address: str(req.body.address, 500),
    });

    res.status(201).json({
      success: true,
      message: "Order placed",
      order: {
        orderNumber: order.orderNumber,
        total: order.total,
        items: order.items,
        customerName: order.customerName,
        address: order.address,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Could not place your order. Please try again.",
    });
  }
};

// ---------- ADMIN ----------

// GET /api/orders?status=new&search=VDF&page=1
export const getOrders = async (req, res) => {
  try {
    const { page, limit, skip } = getPaging(req.query);
    const filter = {};

    if (STATUSES.includes(req.query.status)) filter.status = req.query.status;

    const search = str(req.query.search, 60);
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [{ orderNumber: rx }, { customerName: rx }, { phone: rx }];
    }

    const [orders, total, grouped] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit),
      Order.countDocuments(filter),
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    ]);

    const counts = { new: 0, confirmed: 0, delivered: 0, cancelled: 0 };
    grouped.forEach((g) => {
      counts[g._id] = g.count;
    });

    res.status(200).json({
      success: true,
      orders,
      total,
      page,
      pages: Math.ceil(total / limit) || 1,
      counts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/orders/:id   { status?, notes? }
export const updateOrder = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const order = await Order.findById(req.params.id);
    if (!order) return notFound(res);

    if (req.body.status !== undefined) {
      if (!STATUSES.includes(req.body.status)) return bad(res, "Invalid status");
      order.status = req.body.status;
    }
    if (req.body.notes !== undefined) order.notes = str(req.body.notes, 2000);

    await order.save();
    res.status(200).json({ success: true, message: "Order updated", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/orders/:id
export const deleteOrder = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const order = await Order.findById(req.params.id);
    if (!order) return notFound(res);

    await order.deleteOne();
    res.status(200).json({ success: true, message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};