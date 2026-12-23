import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Check, MessageCircle, Leaf } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { getProductImage } from "../../utils/imageUrl";
import { getWhatsAppLink } from "../../data/siteConfig";

export default function ProductCard({ product, variants }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const src = getProductImage(product, 600);
  const outOfStock = product.inStock === false;

  // "Added" feedback 1.6 sec baad wapas normal
  useEffect(() => {
    if (!added) return;
    const id = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(id);
  }, [added]);

  const handleAdd = () => {
    if (outOfStock) return;
    addItem({
      id: product._id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      weight: product.weight,
      imageUrl: product.images?.[0]?.url || null,
      inStock: true,
    });
    setAdded(true);
  };

  return (
    <motion.div
      variants={variants}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/5 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/15"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-cream-dark to-cream">
        {src ? (
          <img
            src={src}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
              outOfStock ? "opacity-60 grayscale" : ""
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Leaf size={56} className="text-olive/30" />
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-olive px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg">
          {product.category}
        </span>
        {outOfStock && (
          <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg">
            Out of Stock
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold text-navy sm:text-xl">
          {product.name}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-charcoal/50">
          {product.weight}
        </p>
        <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-charcoal/70">
          {product.description}
        </p>

        <p className="mt-4 font-display text-2xl font-bold text-gold-dark">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all duration-300 ${
              outOfStock
                ? "cursor-not-allowed bg-gray-200 text-gray-500"
                : added
                ? "bg-olive text-white"
                : "bg-navy text-white hover:bg-navy-light"
            }`}
          >
            {outOfStock ? (
              "Out of Stock"
            ) : added ? (
              <>
                <Check size={18} /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={18} /> Add to Cart
              </>
            )}
          </button>

          <a
            href={getWhatsAppLink(
              outOfStock
                ? `Hello Velnorix, is ${product.name} (${product.weight}) available soon?`
                : `Hello Velnorix, I want to order ${product.name} (${product.weight}).`
            )}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-olive/30 text-olive transition-all hover:border-olive hover:bg-olive hover:text-white"
          >
            <MessageCircle size={20} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}