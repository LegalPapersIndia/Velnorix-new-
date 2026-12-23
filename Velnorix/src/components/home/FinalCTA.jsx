import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Mail, MapPin } from "lucide-react";
import { getAsset } from "../../utils/getAsset";
import { siteConfig, getWhatsAppLink } from "../../data/siteConfig";

export default function FinalCTA() {
  const bg = getAsset("cta-bg");

  return (
    <section className="relative isolate overflow-hidden bg-navy-dark py-24 lg:py-32">
      {bg && (
        <img
          src={bg}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/90 via-navy-dark/65 to-navy-dark/30" />
      <div className="pointer-events-none absolute -left-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">
            <span className="h-px w-8 bg-gold" />
            Let&apos;s Work Together
          </span>

          <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Ready to Build Your{" "}
            <span className="text-gold">Team?</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Share your manpower, recruitment or security requirement with us
            and get a quick, no-obligation response from our team.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
            >
              Get a Free Quote
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href={getWhatsAppLink("Hello Velnorix, I need manpower for my business.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:border-gold hover:bg-white/10"
            >
              <MessageCircle size={18} className="text-gold" />
              WhatsApp Us
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-3 text-sm text-white/70 sm:flex-row sm:flex-wrap sm:gap-x-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <Mail size={16} className="text-gold" />
              {siteConfig.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-gold" />
              {siteConfig.city}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}