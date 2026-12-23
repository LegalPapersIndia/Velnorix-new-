import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  text,
  align = "center",
  light = false,
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`flex max-w-3xl flex-col ${
        isCenter ? "mx-auto items-center text-center" : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? "text-gold-light" : "text-gold-dark"
          }`}
        >
          <span className="h-px w-8 bg-gold" />
          {eyebrow}
          {isCenter && <span className="h-px w-8 bg-gold" />}
        </span>
      )}

      <h2
        className={`mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}{" "}
        {highlight && <span className="text-gold">{highlight}</span>}
      </h2>

      {text && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? "text-white/70" : "text-charcoal/70"
          }`}
        >
          {text}
        </p>
      )}
    </motion.div>
  );
}