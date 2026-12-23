import { useState, useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  ImageOff,
  Package,
  CheckCircle2,
  AlertCircle,
  PackageX,
  Star,
  Eye,
} from "lucide-react";
import {
  getAllProductsAdmin,
  deleteProduct,
  updateProductStatus,
} from "../api/productApi";
import ProductFormModal from "../components/products/ProductFormModal";
import ConfirmModal from "../components/common/ConfirmModal";
import ToggleSwitch from "../components/common/ToggleSwitch";

const rupee = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const Thumb = ({ product, className = "w-12 h-12" }) => {
  const url = product.images?.[0]?.url;
  return url ? (
    <img
      src={url}
      alt={product.name}
      className={`${className} rounded-lg object-cover shrink-0`}
    />
  ) : (
    <div
      className={`${className} rounded-lg bg-gray-100 flex items-center justify-center shrink-0`}
    >
      <ImageOff size={16} className="text-gray-300" />
    </div>
  );
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState(null);
  const noticeTimer = useRef(null);

  const showNotice = (type, message) => {
    setNotice({ type, message });
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 3000);
  };

  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  const fetchProducts = async (showLoader = true) => {
    if (showLoader) setLoading(true);
    setLoadError("");
    try {
      const { data } = await getAllProductsAdmin();
      setProducts(data.products);
    } catch (error) {
      setLoadError(error.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products]
  );

  const stats = useMemo(
    () => ({
      total: products.length,
      active: products.filter((p) => p.isActive).length,
      out: products.filter((p) => !p.inStock).length,
      featured: products.filter((p) => p.featured).length,
    }),
    [products]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q)) return false;
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (statusFilter === "active" && !p.isActive) return false;
      if (statusFilter === "hidden" && p.isActive) return false;
      if (statusFilter === "out" && p.inStock) return false;
      return true;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const openAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSaved = (message) => {
    setModalOpen(false);
    showNotice("success", message);
    fetchProducts(false);
  };

  // Toggle with instant UI update, revert if the API fails
  const handleToggle = async (product, field, value) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === product._id ? { ...p, [field]: value } : p))
    );
    try {
      await updateProductStatus(product._id, { [field]: value });
    } catch (error) {
      setProducts((prev) =>
        prev.map((p) => (p._id === product._id ? { ...p, [field]: !value } : p))
      );
      showNotice("error", error.response?.data?.message || "Could not update product");
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteProduct(deleteTarget._id);
      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
      showNotice("success", "Product deleted");
    } catch (error) {
      showNotice("error", error.response?.data?.message || "Could not delete product");
    } finally {
      setDeleting(false);
    }
  };

  const statCards = [
    { label: "Total Products", value: stats.total, icon: Package },
    { label: "Visible on Site", value: stats.active, icon: Eye },
    { label: "Out of Stock", value: stats.out, icon: PackageX },
    { label: "Featured", value: stats.featured, icon: Star },
  ];

  const selectClass =
    "px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-green-950 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all";

  return (
    <div>
      {/* Notice */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-5 right-5 z-[70] flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl text-sm font-medium text-white ${
              notice.type === "error" ? "bg-red-600" : "bg-green-950"
            }`}
          >
            {notice.type === "error" ? (
              <AlertCircle size={17} />
            ) : (
              <CheckCircle2 size={17} className="text-amber-400" />
            )}
            {notice.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-green-950 mb-1">
            Products
          </h1>
          <p className="text-gray-500 text-sm">
            Manage the Valley Dry Fruits products shown on the website.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 bg-green-800 text-white font-medium px-5 py-2.5 rounded-xl hover:bg-green-900 transition-colors shrink-0"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {statCards.map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-green-950 flex items-center justify-center shrink-0">
              <s.icon size={18} className="text-amber-400" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xl text-green-950 leading-tight">{s.value}</p>
              <p className="text-xs text-gray-400 truncate">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1 md:max-w-xs">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 outline-none transition-all text-sm"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className={selectClass}
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={selectClass}
        >
          <option value="all">All status</option>
          <option value="active">Visible on site</option>
          <option value="hidden">Hidden</option>
          <option value="out">Out of stock</option>
        </select>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-green-800 border-t-amber-400 rounded-full animate-spin" />
          </div>
        ) : loadError ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <AlertCircle size={32} className="text-red-300 mb-3" />
            <p className="text-gray-500 mb-4">{loadError}</p>
            <button
              onClick={() => fetchProducts()}
              className="px-5 py-2 rounded-xl bg-green-800 text-white text-sm font-medium hover:bg-green-900"
            >
              Try again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <ImageOff size={32} className="text-gray-300 mb-3" />
            <p className="text-gray-400">
              {products.length === 0
                ? "No products yet. Click “Add Product” to create your first one."
                : "No products match your filters."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-4 font-medium text-gray-500">Product</th>
                    <th className="text-left px-5 py-4 font-medium text-gray-500">Category</th>
                    <th className="text-left px-5 py-4 font-medium text-gray-500">Price</th>
                    <th className="text-center px-3 py-4 font-medium text-gray-500">In stock</th>
                    <th className="text-center px-3 py-4 font-medium text-gray-500">Featured</th>
                    <th className="text-center px-3 py-4 font-medium text-gray-500">Visible</th>
                    <th className="text-right px-5 py-4 font-medium text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((product) => (
                    <motion.tr
                      key={product._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Thumb product={product} />
                          <div className="min-w-0">
                            <p className="font-medium text-green-950 truncate">{product.name}</p>
                            <p className="text-xs text-gray-400">{product.weight}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{product.category}</td>
                      <td className="px-5 py-4 font-medium text-green-950">{rupee(product.price)}</td>
                      <td className="px-3 py-4 text-center">
                        <ToggleSwitch
                          size="sm"
                          label="In stock"
                          checked={product.inStock}
                          onChange={(v) => handleToggle(product, "inStock", v)}
                        />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <ToggleSwitch
                          size="sm"
                          label="Featured"
                          checked={product.featured}
                          onChange={(v) => handleToggle(product, "featured", v)}
                        />
                      </td>
                      <td className="px-3 py-4 text-center">
                        <ToggleSwitch
                          size="sm"
                          label="Visible"
                          checked={product.isActive}
                          onChange={(v) => handleToggle(product, "isActive", v)}
                        />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEdit(product)}
                            aria-label={`Edit ${product.name}`}
                            className="p-2 rounded-lg text-green-700 hover:bg-green-50 transition-colors"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(product)}
                            aria-label={`Delete ${product.name}`}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden divide-y divide-gray-100">
              {filtered.map((product) => (
                <div key={product._id} className="p-4">
                  <div className="flex items-start gap-3">
                    <Thumb product={product} className="w-16 h-16" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-green-950">{product.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {product.category} · {product.weight}
                      </p>
                      <p className="font-display text-lg text-green-950 mt-1">
                        {rupee(product.price)}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        onClick={() => openEdit(product)}
                        aria-label={`Edit ${product.name}`}
                        className="p-2 rounded-lg text-green-700 hover:bg-green-50"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(product)}
                        aria-label={`Delete ${product.name}`}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-3">
                    {[
                      { field: "inStock", label: "In stock" },
                      { field: "featured", label: "Featured" },
                      { field: "isActive", label: "Visible" },
                    ].map((t) => (
                      <div
                        key={t.field}
                        className="flex flex-col items-center gap-1.5 rounded-xl bg-gray-50 py-2.5"
                      >
                        <ToggleSwitch
                          size="sm"
                          label={t.label}
                          checked={product[t.field]}
                          onChange={(v) => handleToggle(product, t.field, v)}
                        />
                        <span className="text-[11px] text-gray-500">{t.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Add / Edit */}
      {modalOpen && (
        <ProductFormModal
          product={editingProduct}
          categories={categories}
          onClose={() => setModalOpen(false)}
          onSuccess={handleSaved}
        />
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Product?"
          message={`Are you sure you want to delete "${deleteTarget.name}"? Its images will also be removed. This cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
};

export default Products;