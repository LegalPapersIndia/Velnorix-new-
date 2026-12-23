import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../../data/siteConfig";

export const inputClass =
  "w-full rounded-xl border border-navy/10 bg-cream px-4 py-3 text-sm text-charcoal outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30";

export function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy">
        {label} {required && <span className="text-gold-dark">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

// Bots ye chhupa hua field bhar dete hain, asli log ise dekh bhi nahi paate
export function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      <AlertCircle size={18} className="mt-0.5 shrink-0" />
      {message}
    </div>
  );
}

export function SubmitSuccess({
  title,
  text,
  whatsappMessage,
  onReset,
  resetLabel = "Submit another",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center px-2 py-8 text-center sm:py-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-olive/10"
      >
        <CheckCircle2 size={44} className="text-olive" />
      </motion.div>

      <h3 className="mt-6 font-display text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/70 sm:text-base">
        {text}
      </p>

      <div className="mt-7 flex w-full max-w-sm flex-col gap-3">
        {whatsappMessage && (
          <a
            href={getWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
          >
            <MessageCircle size={18} />
            Also message us on WhatsApp
          </a>
        )}
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-full border-2 border-navy/15 px-6 py-3 text-sm font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
          >
            {resetLabel}
          </button>
        )}
      </div>
    </motion.div>
  );
}