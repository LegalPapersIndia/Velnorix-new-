import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Home, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/siteConfig";

const quickLinks = [
  { label: "Services", path: "/services" },
  { label: "Recruitment", path: "/recruitment" },
  { label: "Security", path: "/security" },
  { label: "Dry Fruits", path: "/shop" },
];

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light px-5 pb-16 pt-32 text-center">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/30 blur-3xl"
      />

      <div className="max-w-xl">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text font-display text-8xl font-bold leading-none text-transparent sm:text-9xl"
        >
          404
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h2 className="mt-6 font-display text-2xl font-bold text-white sm:text-4xl">
            Page Not Found
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            The page you are looking for does not exist or may have been moved.
            Let us help you find your way back.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
            >
              <Home size={18} />
              Back to Home
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href={getWhatsAppLink("Hello Velnorix, I need some help.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 font-semibold text-white transition-all hover:border-gold hover:bg-white/10"
            >
              <MessageCircle size={18} className="text-gold" />
              Contact Us
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
            <span>Or visit:</span>
            {quickLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className="font-medium text-gold-light transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}