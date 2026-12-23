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