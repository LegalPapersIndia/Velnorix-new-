import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, Upload, Trash2, Loader2 } from "lucide-react";
import { createProduct, updateProduct } from "../../api/productApi";
import ToggleSwitch from "../common/ToggleSwitch";

const MAX_IMAGES = 3;
const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];
const DEFAULT_CATEGORIES = ["Nuts", "Dried Fruits", "Seeds & Makhana", "Mixes & Gift Packs"];

const inputClass =
  "w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none text-sm transition-all";
const labelClass =
  "block text-xs font-mono uppercase tracking-wider text-green-800 mb-2";

const ProductFormModal = ({ product, categories = [], onClose, onSuccess }) => {
  const isEdit = !!product;

  const [form, setForm] = useState({
    name: product?.name || "",
    category: product?.category || "",
    price: product?.price ?? "",
    weight: product?.weight || "",
    description: product?.description || "",
  });
  const [flags, setFlags] = useState({
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? false,
    isActive: product?.isActive ?? true,
  });
  const [existing, setExisting] = useState(product?.images || []);
  const [removed, setRemoved] = useState([]);
  const [newFiles, setNewFiles] = useState([]); // { file, preview }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Object URLs cleanup
  const filesRef = useRef([]);
  filesRef.current = newFiles;
  useEffect(
    () => () => filesRef.current.forEach((f) => URL.revokeObjectURL(f.preview)),
    []
  );

  // Body scroll lock + Escape
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && !loading && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [loading, onClose]);

  const categoryOptions = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories]));
  const totalImages = existing.length + newFiles.length;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    setError("");

    const room = MAX_IMAGES - totalImages;
    if (room <= 0) {
      setError(`Maximum ${MAX_IMAGES} images allowed`);
      return;
    }

    const accepted = [];
    for (const file of picked) {
      if (!ALLOWED.includes(file.type)) {
        setError("Only JPG, PNG or WebP images are allowed");
        continue;
      }
      if (file.size > MAX_SIZE) {
        setError(`"${file.name}" is larger than 5MB`);
        continue;
      }
      accepted.push({ file, preview: URL.createObjectURL(file) });
    }

    if (accepted.length > room) {
      setError(`You can add only ${room} more image(s)`);
      accepted.slice(room).forEach((a) => URL.revokeObjectURL(a.preview));
    }
    setNewFiles((prev) => [...prev, ...accepted.slice(0, room)]);
  };

  const removeExisting = (publicId) => {
    setExisting((prev) => prev.filter((img) => img.publicId !== publicId));
    setRemoved((prev) => [...prev, publicId]);
  };

  const removeNew = (index) => {
    setNewFiles((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Please enter the product name");
    if (!form.category.trim()) return setError("Please enter or select a category");
    if (!form.weight.trim()) return setError("Please enter weight / pack size (e.g. 500 g)");
    const priceNumber = Number(form.price);
    if (form.price === "" || Number.isNaN(priceNumber) || priceNumber < 0) {
      return setError("Please enter a valid price");
    }

    const data = new FormData();
    data.append("name", form.name.trim());
    data.append("category", form.category.trim());
    data.append("price", String(priceNumber));
    data.append("weight", form.weight.trim());
    data.append("description", form.description.trim());
    data.append("inStock", String(flags.inStock));
    data.append("featured", String(flags.featured));
    data.append("isActive", String(flags.isActive));
    if (removed.length > 0) data.append("removeImages", JSON.stringify(removed));
    newFiles.forEach((f) => data.append("images", f.file));

    setLoading(true);
    try {
      if (isEdit) {
        await updateProduct(product._id, data);
        onSuccess("Product updated");
      } else {
        await createProduct(data);
        onSuccess("Product added");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl w-full max-w-2xl my-4 sm:my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-gray-100">
          <h3 className="font-display text-xl text-green-950">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h3>
          <button
            onClick={onClose}
            disabled={loading}
            aria-label="Close"
            className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Images */}
          <div>
            <label className={labelClass}>
              Product Images ({totalImages}/{MAX_IMAGES})
            </label>
            <div className="grid grid-cols-3 gap-3">
              {existing.map((img, i) => (
                <div
                  key={img.publicId}
                  className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 group"
                >
                  <img src={img.url} alt="Product" className="w-full h-full object-cover" />
                  {i === 0 && (
                    <span className="absolute left-2 top-2 text-[10px] font-semibold bg-green-950 text-amber-400 px-2 py-0.5 rounded-full">
                      Main
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeExisting(img.publicId)}
                    aria-label="Remove image"
                    className="absolute right-2 top-2 w-7 h-7 rounded-full bg-white/90 text-red-600 flex items-center justify-center shadow hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              {newFiles.map((item, i) => (
                <div
                  key={item.preview}
                  className="relative aspect-square rounded-xl overflow-hidden border-2 border-amber-400/60"
                >
                  <img src={item.preview} alt="New" className="w-full h-full object-cover" />
                  <span className="absolute left-2 top-2 text-[10px] font-semibold bg-amber-400 text-green-950 px-2 py-0.5 rounded-full">
                    {existing.length === 0 && i === 0 ? "Main · New" : "New"}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeNew(i)}
                    aria-label="Remove image"
                    className="absolute right-2 top-2 w-7 h-7 rounded-full bg-white/90 text-red-600 flex items-center justify-center shadow hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}

              {totalImages < MAX_IMAGES && (
                <label className="aspect-square flex flex-col items-center justify-center gap-1.5 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-amber-400 hover:bg-amber-50/40 transition-colors text-center px-2">
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-xs text-gray-500">Add image</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleFiles}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              JPG, PNG or WebP, max 5MB each. First image is the main image shown on the website.
            </p>
          </div>

          {/* Name + Category */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Premium Almonds"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Category *</label>
              <input
                type="text"
                name="category"
                list="category-options"
                value={form.category}
                onChange={handleChange}
                placeholder="Select or type a new one"
                className={inputClass}
              />
              <datalist id="category-options">
                {categoryOptions.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Price + Weight */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Price (₹) *</label>
              <input
                type="number"
                name="price"
                min="0"
                step="any"
                inputMode="decimal"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g. 450"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Weight / Pack size *</label>
              <input
                type="text"
                name="weight"
                value={form.weight}
                onChange={handleChange}
                placeholder="e.g. 500 g"
                className={inputClass}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Description</label>
            <textarea
              name="description"
              rows={3}
              maxLength={1000}
              value={form.description}
              onChange={handleChange}
              placeholder="Short description shown on the product card"
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Toggles */}
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { key: "inStock", label: "In stock", hint: "Off = Out of stock" },
              { key: "featured", label: "Featured", hint: "Show on Home page" },
              { key: "isActive", label: "Visible", hint: "Off = hidden on site" },
            ].map((t) => (
              <div
                key={t.key}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50/60 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-green-950">{t.label}</p>
                  <p className="text-xs text-gray-400">{t.hint}</p>
                </div>
                <ToggleSwitch
                  checked={flags[t.key]}
                  onChange={(value) => setFlags((f) => ({ ...f, [t.key]: value }))}
                  label={t.label}
                />
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-green-800 text-white font-semibold hover:bg-green-900 transition-colors disabled:opacity-60"
            >
              {loading && <Loader2 size={17} className="animate-spin" />}
              {loading ? "Saving..." : isEdit ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ProductFormModal;