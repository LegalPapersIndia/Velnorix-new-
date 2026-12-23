import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Leaf,
  Info,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductsContext";
import { getProductImage } from "../../utils/imageUrl";
import { getWhatsAppLink } from "../../data/siteConfig";
import { apiPost } from "../../api/client";
import { friendlyError } from "../../hooks/useSubmit";
import { isValidPhone } from "../../utils/validate";

const rupee = (n) => `₹${n.toLocaleString("en-IN")}`;

const inputClass =
  "w-full rounded-xl border border-navy/10 bg-cream px-4 py-2.5 text-sm outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30";

function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();
  const src = getProductImage(item, 160);
  const unavailable = item.inStock === false;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      className={`flex gap-4 rounded-2xl border bg-white p-3 shadow-sm ${
        unavailable ? "border-red-200" : "border-navy/5"
      }`}
    >
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cream-dark to-cream">
        {src ? (
          <img
            src={src}
            alt={item.name}
            className={`h-full w-full object-cover ${unavailable ? "grayscale" : ""}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Leaf size={28} className="text-olive/40" />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="truncate font-display text-base font-semibold text-navy">
              {item.name}
            </h4>
            <p className="text-xs text-charcoal/50">
              {item.weight} &middot; {rupee(item.price)}
            </p>
            {unavailable && (
              <p className="mt-0.5 text-xs font-semibold text-red-600">
                Out of stock, please remove
              </p>
            )}
          </div>
          <button
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.name}`}
            className="shrink-0 rounded-full p-1.5 text-charcoal/40 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-navy/10 bg-cream">
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              aria-label="Decrease quantity"
              className="flex h-8 w-8 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <Minus size={14} />
            </button>
            <span className="min-w-7 text-center text-sm font-semibold text-navy">
              {item.qty}
            </span>
            <button
              onClick={() => updateQty(item.id, item.qty + 1)}
              aria-label="Increase quantity"
              disabled={unavailable}
              className="flex h-8 w-8 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-40"
            >
              <Plus size={14} />
            </button>
          </div>
          <p className="font-display text-base font-bold text-gold-dark">
            {rupee(item.price * item.qty)}
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export default function CartDrawer() {
  const { items, totalItems, totalPrice, clearCart, syncItems, isOpen, closeCart } =
    useCart();
  const { products, status, reload } = useProducts();
  const { pathname } = useLocation();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState({});
  const [orderError, setOrderError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [placed, setPlaced] = useState(null);

  const hasUnavailable = items.some((i) => i.inStock === false);

  // Cart ko latest products ke saath sync karo
  useEffect(() => {
    if (status === "ready") syncItems(products);
  }, [status, products, syncItems]);

  // Close drawer on route change
  useEffect(() => {
    closeCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Drawer band hone ke baad confirmation screen reset
  useEffect(() => {
    if (isOpen) return;
    const t = setTimeout(() => {
      setPlaced(null);
      setOrderError("");
    }, 400);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Lock body scroll + Escape to close
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  const whatsappFallback = () => {
    const lines = items.map(
      (it, i) =>
        `${i + 1}. ${it.name} (${it.weight}) x ${it.qty} = ${rupee(it.price * it.qty)}`
    );
    return getWhatsAppLink(
      [
        "Hello Velnorix, I want to order from Valley Dry Fruits:",
        "",
        ...lines,
        "",
        `Total: ${rupee(totalPrice)}`,
        "",
        name.trim() ? `Name: ${name.trim()}` : null,
        phone.trim() ? `Phone: ${phone.trim()}` : null,
        address.trim() ? `Address: ${address.trim()}` : null,
      ]
        .filter((l) => l !== null)
        .join("\n")
    );
  };

  const handlePlaceOrder = async () => {
    setOrderError("");

    const er = {};
    if (!name.trim()) er.name = "Please enter your name";
    if (!isValidPhone(phone)) er.phone = "Enter a valid 10-digit mobile number";
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    if (hasUnavailable) {
      setOrderError("Please remove out-of-stock items to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiPost("/orders", {
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: items.map((i) => ({ id: i.id, qty: i.qty })),
      });
      setPlaced({ ...res.order, phone: phone.trim() });
      clearCart();
      setName("");
      setPhone("");
      setAddress("");
    } catch (err) {
      setOrderError(friendlyError(err));
      reload(); // stock / price ko dobara sync karo
    } finally {
      setSubmitting(false);
    }
  };

  const confirmationWhatsApp = () => {
    const lines = placed.items.map(
      (it, i) =>
        `${i + 1}. ${it.name} (${it.weight}) x ${it.qty} = ${rupee(it.price * it.qty)}`
    );
    return getWhatsAppLink(
      [
        `Hello Velnorix, I have placed order ${placed.orderNumber} on your website:`,
        "",
        ...lines,
        "",
        `Total: ${rupee(placed.total)}`,
      ].join("\n")
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed right-0 top-0 z-[61] flex h-dvh w-full max-w-md flex-col bg-cream shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-navy to-navy-light px-5 py-4">
              <div className="flex items-center gap-3">
                <ShoppingBag size={22} className="text-gold-light" />
                <h3 className="font-display text-xl font-semibold text-white">
                  {placed ? "Order Placed" : "Your Cart"}
                </h3>
                {!placed && totalItems > 0 && (
                  <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-bold text-navy">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold"
              >
                <X size={18} />
              </button>
            </div>

            {placed ? (
              /* Confirmation */
              <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-olive/10"
                >
                  <CheckCircle2 size={44} className="text-olive" />
                </motion.div>
                <h4 className="mt-5 font-display text-2xl font-bold text-navy">
                  Thank you, {placed.customerName}!
                </h4>
                <p className="mt-2 text-sm text-charcoal/70">
                  Your order has been received. Our team will call you on{" "}
                  <span className="font-semibold text-navy">{placed.phone}</span> to confirm
                  the final price and delivery.
                </p>

                <div className="mt-6 w-full rounded-2xl border border-navy/10 bg-white p-4 text-left">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal/60">Order number</span>
                    <span className="font-mono font-bold text-navy">{placed.orderNumber}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 border-t border-navy/10 pt-3 text-sm">
                    {placed.items.map((it, i) => (
                      <li key={`${it.name}-${i}`} className="flex justify-between gap-3">
                        <span className="text-charcoal/75">
                          {it.name} ({it.weight}) &times; {it.qty}
                        </span>
                        <span className="shrink-0 font-medium text-navy">
                          {rupee(it.price * it.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center justify-between border-t border-navy/10 pt-3">
                    <span className="text-sm font-medium text-charcoal/70">Total</span>
                    <span className="font-display text-xl font-bold text-gold-dark">
                      {rupee(placed.total)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex w-full flex-col gap-3">
                  <a
                    href={confirmationWhatsApp()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
                  >
                    <MessageCircle size={18} />
                    Also message us on WhatsApp
                  </a>
                  <button
                    onClick={closeCart}
                    className="rounded-full border-2 border-navy/15 px-6 py-3 text-sm font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-olive/10">
                  <Leaf size={44} className="text-olive" />
                </div>
                <h4 className="mt-6 font-display text-xl font-semibold text-navy">
                  Your cart is empty
                </h4>
                <p className="mt-2 text-sm text-charcoal/60">
                  Add some premium dry fruits and place your order.
                </p>
                <Link
                  to="/shop"
                  onClick={closeCart}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto p-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="space-y-3.5 border-t border-navy/10 bg-white p-5">
                  <div className="grid gap-3">
                    <div>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setErrors((er) => ({ ...er, name: undefined }));
                        }}
                        placeholder="Your name *"
                        className={inputClass}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((er) => ({ ...er, phone: undefined }));
                        }}
                        placeholder="Mobile number *"
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Delivery address / city (optional)"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-charcoal/70">Total</span>
                    <span className="font-display text-2xl font-bold text-navy">
                      {rupee(totalPrice)}
                    </span>
                  </div>

                  {hasUnavailable || orderError ? (
                    <div className="space-y-2 rounded-xl bg-red-50 px-3 py-2.5 text-xs leading-relaxed text-red-700">
                      <p className="flex items-start gap-2">
                        <AlertCircle size={14} className="mt-0.5 shrink-0" />
                        {orderError ||
                          "Some items are out of stock. Please remove them to continue."}
                      </p>
                      {orderError && !hasUnavailable && (
                        <a
                          href={whatsappFallback()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold underline"
                        >
                          <MessageCircle size={13} /> Order on WhatsApp instead
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-start gap-2 rounded-xl bg-gold/10 px-3 py-2.5 text-xs leading-relaxed text-charcoal/70">
                      <Info size={14} className="mt-0.5 shrink-0 text-gold-dark" />
                      Final price and delivery details will be confirmed by our team on call
                      or WhatsApp.
                    </div>
                  )}

                  <button
                    onClick={handlePlaceOrder}
                    disabled={hasUnavailable || submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" /> Placing order...
                      </>
                    ) : (
                      <>Place Order</>
                    )}
                  </button>

                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs font-medium text-charcoal/50 transition-colors hover:text-red-600"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}