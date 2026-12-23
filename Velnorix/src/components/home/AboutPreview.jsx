import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, MapPin, Users, Building2 } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { getAsset } from "../../utils/getAsset";

const points = [
  "Contractual, skilled & unskilled manpower supply",
  "Recruitment & placement in India and abroad",
  "Security guards with professional training",
  "Valley Dry Fruits, our premium dry fruits brand",
];

function ImageBox({ name, alt, icon: Icon, className = "" }) {
  const src = getAsset(name);
  return (
    <div
      className={`relative overflow-hidden bg-linear-to-br from-navy-light to-navy-dark ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Icon size={48} className="text-white/15" />
        </div>
      )}
    </div>
  );
}

export default function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
        {/* Left: image collage */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-lg pb-14 pr-6 lg:max-w-none"
        >
          {/* Gold frame */}
          <div className="pointer-events-none absolute -left-4 -top-4 h-40 w-40 rounded-3xl border-2 border-gold/50" />
          <div className="pointer-events-none absolute -bottom-2 left-8 h-24 w-24 rounded-full bg-gold/20 blur-2xl" />

          {/* Main image */}
          <ImageBox
            name="about-office"
            alt="Velnorix team at work"
            icon={Building2}
            className="relative aspect-4/5 w-[80%] rounded-3xl shadow-2xl shadow-navy/20"
          />

          {/* Secondary image */}
          <ImageBox
            name="about-workforce"
            alt="Skilled workforce"
            icon={Users}
            className="absolute bottom-0 right-0 aspect-square w-[52%] rounded-3xl border-[6px] border-white shadow-2xl shadow-navy/25"
          />

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-8 flex items-center gap-3 rounded-2xl border border-gold/30 bg-navy px-4 py-3 shadow-2xl shadow-navy/30 sm:right-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-gold to-gold-light">
              <MapPin size={20} className="text-navy" />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] uppercase tracking-widest text-white/50">
                Based in
              </p>
              <p className="text-sm font-semibold text-white">Mohali, Punjab</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: content */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Velnorix"
            title="Your Reliable Partner in"
            highlight="Workforce & Recruitment"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/75 sm:text-lg"
          >
            <p>
              Velnorix Manpower Pvt Ltd is a Mohali-based company working as
              consultants, suppliers and providers of all types of manpower,
              including contractual, skilled, unskilled and trained labour,
              staff and managerial personnel.
            </p>
            <p>
              We also act as placement, employment and recruitment agents for
              managers, professionals, executives and technical staff in India
              and abroad, and provide trained security personnel to industries.
              Through our Valley Dry Fruits brand, we bring premium quality dry
              fruits to your table.
            </p>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {points.map((point) => (
              <motion.li
                key={point}
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  show: { opacity: 1, x: 0 },
                }}
                className="flex items-start gap-3 rounded-xl bg-cream px-4 py-3 text-sm font-medium text-navy"
              >
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
                {point}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              to="/about"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-3.5 font-semibold text-white shadow-xl shadow-navy/25 transition-all hover:bg-navy-light"
            >
              More About Us
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy/15 px-8 py-3.5 font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}