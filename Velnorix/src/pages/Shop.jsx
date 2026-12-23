import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  MessageCircle,
  PackageCheck,
  PackageOpen,
  X,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import PageCTA from "../components/common/PageCTA";
import SectionHeading from "../components/common/SectionHeading";
import ProductCard from "../components/shop/ProductCard";
import ProductSkeletonGrid from "../components/shop/ProductSkeleton";
import { useProducts } from "../context/ProductsContext";
import { useCart } from "../context/CartContext";

const steps = [
  {
    icon: ShoppingBag,
    title: "Add to Cart",
    text: "Pick your favourite dry fruits and add them to your cart.",
  },
  {
    icon: MessageCircle,
    title: "Send Order on WhatsApp",
    text: "Enter your name and send the complete order with one tap.",
  },
  {
    icon: PackageCheck,
    title: "We Confirm & Arrange",
    text: "Our team confirms the final price and delivery details with you.",
  },
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const rupee = (n) => `₹${n.toLocaleString("en-IN")}`;

export default function Shop() {
  const { products, categories, status, reload } = useProducts();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const { totalItems, totalPrice, openCart } = useCart();

  // Agar selected category ab exist nahi karti (admin ne hata di), "All" par wapas
  const activeCategory = categories.includes(category) ? category : "All";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (activeCategory === "All" || p.category === activeCategory) &&
        (q === "" || p.name.toLowerCase().includes(q))
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeCategory, query, sort]);

  const countFor = (cat) =>
    cat === "All"
      ? products.length
      : products.filter((p) => p.category === cat).length;

  return (
    <>
      <PageHero
        eyebrow="Valley Dry Fruits"
        title="Premium Dry Fruits,"
        highlight="Picked for You"
        text="Browse our range, add your favourites to the cart and send your order on WhatsApp."
        image="shop-hero"
        crumb="Dry Fruits"
      />

      <section className="relative overflow-hidden bg-cream pb-20 pt-6 lg:pb-28">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-olive/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          {/* Toolbar */}
          <div className="rounded-3xl border border-navy/5 bg-white p-4 shadow-xl shadow-navy/5 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
                {categories.map((cat) => {
                  const active = cat === activeCategory;
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                        active
                          ? "bg-navy text-white shadow-lg shadow-navy/20"
                          : "bg-cream text-navy hover:bg-gold/20"
                      }`}
                    >
                      {cat}
                      <span
                        className={`ml-2 rounded-full px-2 py-0.5 text-[11px] ${
                          active ? "bg-gold text-navy" : "bg-navy/10 text-navy/70"
                        }`}
                      >
                        {countFor(cat)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search dry fruits"
                    className="w-full rounded-full border border-navy/10 bg-cream py-2.5 pl-10 pr-9 text-sm outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30 sm:w-56"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-navy"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-full border border-navy/10 bg-cream px-4 py-2.5 text-sm text-navy outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* States */}
          {status === "loading" && (
            <ProductSkeletonGrid
              count={8}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4"
            />
          )}

          {status === "error" && (
            <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-red-200 bg-white px-6 py-16 text-center">
              <AlertCircle size={48} className="text-red-300" />
              <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                Could not load products
              </h3>
              <p className="mt-2 text-sm text-charcoal/60">
                Please check your internet connection and try again.
              </p>
              <button
                onClick={reload}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                <RefreshCw size={16} /> Try Again
              </button>
            </div>
          )}

          {status === "ready" && (
            <>
              <p className="mt-6 text-sm text-charcoal/60">
                Showing{" "}
                <span className="font-semibold text-navy">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "product" : "products"}
              </p>

              {filtered.length > 0 ? (
                <motion.div
                  key={`${activeCategory}-${sort}-${query}`}
                  variants={gridVariants}
                  initial="hidden"
                  animate="show"
                  className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4"
                >
                  {filtered.map((product) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      variants={cardVariants}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-white px-6 py-16 text-center"
                >
                  <PackageOpen size={52} className="text-navy/25" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                    {products.length === 0 ? "Products coming soon" : "No products found"}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/60">
                    {products.length === 0
                      ? "We are adding our dry fruits range. Please check back soon."
                      : "Try a different search or category."}
                  </p>
                  {products.length > 0 && (
                    <button
                      onClick={() => {
                        setQuery("");
                        setCategory("All");
                      }}
                      className="mt-6 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                    >
                      Reset Filters
                    </button>
                  )}
                </motion.div>
              )}
            </>
          )}
        </div>
      </section>

      {/* How to order */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            light
            eyebrow="How to Order"
            title="Ordering Is"
            highlight="Simple"
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative mt-14 grid gap-8 md:grid-cols-3"
          >
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-gold/40 md:block" />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  variants={cardVariants}
                  className="relative text-center"
                >
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-navy shadow-xl shadow-gold/20">
                    <Icon size={30} className="text-gold-light" />
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-white/65 sm:text-base">
                    {s.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <PageCTA
        title="Looking for bulk or gifting orders?"
        text="Tell us what you need and our team will help with bulk and gift orders of Valley Dry Fruits."
        message="Hello Velnorix, I want to enquire about bulk / gift orders of Valley Dry Fruits."
      />

      {/* Floating "View Cart" bar */}
      {totalItems > 0 && (
        <motion.button
          key="cart-bar"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={openCart}
          className="fixed bottom-5 left-4 right-24 z-40 flex items-center justify-between gap-3 rounded-full bg-gradient-to-r from-navy to-navy-light px-5 py-3.5 text-white shadow-2xl shadow-navy/40 sm:left-1/2 sm:right-auto sm:w-80 sm:-translate-x-1/2"
        >
          <span className="flex items-center gap-2.5 text-sm font-semibold">
            <span className="relative">
              <ShoppingBag size={20} className="text-gold-light" />
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy">
                {totalItems}
              </span>
            </span>
            View Cart
          </span>
          <span className="font-display text-base font-bold text-gold-light">
            {rupee(totalPrice)}
          </span>
        </motion.button>
      )}
    </>
  );
}