import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import { getAsset } from "../../utils/getAsset";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  text,
  image,
  crumb,
}) {
  const bg = image ? getAsset(image) : null;

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-navy-dark via-navy to-navy-light pb-28 pt-36 sm:pt-40 lg:pb-36 lg:pt-48">
      {/* Background image */}
      {bg && (
        <img
          src={bg}
          alt=""
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      <div
        className={`absolute inset-0 -z-10 ${
          bg
            ? "bg-linear-to-r from-navy-dark/90 via-navy-dark/75 to-navy-dark/45"
            : ""
        }`}
      />
      {!bg && (
        <div
          className="absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      )}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-24 -z-10 h-80 w-80 rounded-full bg-gold/30 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-white/60"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"
          >
            <Home size={14} /> Home
          </Link>
          <ChevronRight size={14} />
          <span className="font-medium text-gold-light">{crumb || title}</span>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="mt-6 max-w-3xl"
        >
          {eyebrow && (
            <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">
              <span className="h-px w-8 bg-gold" />
              {eyebrow}
            </span>
          )}

          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}{" "}
            {highlight && <span className="text-gold">{highlight}</span>}
          </h1>

          {text && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {text}
            </p>
          )}
        </motion.div>
      </div>

      {/* Bottom wave into cream */}
      <svg
        className="absolute bottom-0 left-0 h-12.5 w-full fill-cream sm:h-20 lg:h-25"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,64 C240,120 480,0 720,40 C960,80 1200,110 1440,50 L1440,120 L0,120 Z" />
      </svg>
    </section>
  );
}