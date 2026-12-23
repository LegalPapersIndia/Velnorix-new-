import mongoose from "mongoose";
import Product from "../models/Product.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.utils.js";

const MAX_IMAGES = 3;
const FOLDER = "velnorix/products";

// ---------- helpers ----------
const toBool = (value) => value === true || value === "true";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const makeUniqueSlug = async (name, excludeId = null) => {
  const base = slugify(name) || "product";
  let slug = base;
  let count = 1;

  while (
    await Product.findOne({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    })
  ) {
    count += 1;
    slug = `${base}-${count}`;
  }
  return slug;
};

const uploadImages = async (files = []) => {
  const uploaded = [];
  try {
    for (const file of files) {
      const result = await uploadToCloudinary(file.buffer, FOLDER);
      uploaded.push({ url: result.secure_url, publicId: result.public_id });
    }
    return uploaded;
  } catch (error) {
    // Beech mein fail hua to jo upload ho chuka use hata do
    await Promise.allSettled(uploaded.map((i) => deleteFromCloudinary(i.publicId)));
    throw error;
  }
};

const parseJsonArray = (value) => {
  if (!value) return [];
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const invalidId = (res) =>
  res.status(404).json({ success: false, message: "Product not found" });

// ---------- PUBLIC ----------

// GET /api/products?category=Nuts&featured=true&search=almond
export const getProducts = async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    const filter = { isActive: true };

    if (category && category !== "All") filter.category = category;
    if (featured === "true") filter.featured = true;
    if (search) filter.name = { $regex: escapeRegex(search), $options: "i" };

    const products = await Product.find(filter).sort({ createdAt: 1, _id: 1 });
    res.status(200).json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/products/:slug
export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug,
      isActive: true,
    });
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------- ADMIN ----------

// GET /api/products/admin/all
export const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1, _id: -1 });
    res.status(200).json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/products  (multipart/form-data, images optional)
export const createProduct = async (req, res) => {
  let uploaded = [];
  try {
    const { name, category, price, weight, description } = req.body;

    if (!name?.trim() || !category?.trim() || !weight?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, category and weight are required",
      });
    }

    const priceNumber = Number(price);
    if (price === undefined || price === "" || Number.isNaN(priceNumber) || priceNumber < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid price",
      });
    }

    const slug = await makeUniqueSlug(name);
    uploaded = await uploadImages(req.files);

    const product = await Product.create({
      name,
      slug,
      category,
      price: priceNumber,
      weight,
      description: description || "",
      images: uploaded,
      inStock: req.body.inStock === undefined ? true : toBool(req.body.inStock),
      featured: toBool(req.body.featured),
      isActive: req.body.isActive === undefined ? true : toBool(req.body.isActive),
    });

    res.status(201).json({ success: true, message: "Product created", product });
  } catch (error) {
    await Promise.allSettled(uploaded.map((i) => deleteFromCloudinary(i.publicId)));
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/products/:id
// Body (multipart): fields + images (new) + removeImages (JSON array of publicIds)
export const updateProduct = async (req, res) => {
  let uploaded = [];
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);

    const product = await Product.findById(req.params.id);
    if (!product) return invalidId(res);

    const { name, category, price, weight, description } = req.body;

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({ success: false, message: "Name cannot be empty" });
      }
      product.name = name;
    }
    if (category !== undefined) {
      if (!category.trim()) {
        return res.status(400).json({ success: false, message: "Category cannot be empty" });
      }
      product.category = category;
    }
    if (weight !== undefined) {
      if (!weight.trim()) {
        return res.status(400).json({ success: false, message: "Weight cannot be empty" });
      }
      product.weight = weight;
    }
    if (price !== undefined) {
      const priceNumber = Number(price);
      if (price === "" || Number.isNaN(priceNumber) || priceNumber < 0) {
        return res.status(400).json({ success: false, message: "Please enter a valid price" });
      }
      product.price = priceNumber;
    }
    if (description !== undefined) product.description = description;
    if (req.body.inStock !== undefined) product.inStock = toBool(req.body.inStock);
    if (req.body.featured !== undefined) product.featured = toBool(req.body.featured);
    if (req.body.isActive !== undefined) product.isActive = toBool(req.body.isActive);

    // ---- images ----
    const removeIds = parseJsonArray(req.body.removeImages);
    const keptImages = product.images.filter((img) => !removeIds.includes(img.publicId));
    const removedImages = product.images.filter((img) => removeIds.includes(img.publicId));
    const newFiles = req.files || [];

    if (keptImages.length + newFiles.length > MAX_IMAGES) {
      return res.status(400).json({
        success: false,
        message: `A product can have at most ${MAX_IMAGES} images`,
      });
    }

    uploaded = await uploadImages(newFiles);
    product.images = [...keptImages, ...uploaded];

    await product.save();

    // DB save hone ke baad hi purani images Cloudinary se hatao
    await Promise.allSettled(removedImages.map((i) => deleteFromCloudinary(i.publicId)));

    res.status(200).json({ success: true, message: "Product updated", product });
  } catch (error) {
    await Promise.allSettled(uploaded.map((i) => deleteFromCloudinary(i.publicId)));
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/products/:id/status   { inStock?, featured?, isActive? }
export const updateProductStatus = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);

    const product = await Product.findById(req.params.id);
    if (!product) return invalidId(res);

    ["inStock", "featured", "isActive"].forEach((field) => {
      if (req.body[field] !== undefined) product[field] = toBool(req.body[field]);
    });

    await product.save();
    res.status(200).json({ success: true, message: "Product updated", product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return invalidId(res);

    const product = await Product.findById(req.params.id);
    if (!product) return invalidId(res);

    await Promise.allSettled(product.images.map((i) => deleteFromCloudinary(i.publicId)));
    await product.deleteOne();

    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};