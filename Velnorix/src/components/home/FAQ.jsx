import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle, Mail } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { siteConfig, getWhatsAppLink } from "../../data/siteConfig";

const faqs = [
  {
    q: "What types of manpower do you provide?",
    a: "We provide contractual, skilled, semi-skilled, unskilled and trained labour, along with staff and managerial personnel for industries and businesses.",
  },
  {
    q: "Do you handle recruitment and placement abroad?",
    a: "Yes. We act as placement, employment and recruitment agents for managers, professionals, executives and technical staff, in India and abroad. Contact us with your requirement or profile to discuss available opportunities.",
  },
  {
    q: "Do you provide security guards and security training?",
    a: "Yes. We provide security guards and bodyguards, and we also offer training for security personnel, guards and industrial labour manpower.",
  },
  {
    q: "How can I share my manpower requirement?",
    a: "You can fill our contact form, message us on WhatsApp or email us the roles, number of people and timeline you need. Our team will get back to you with the right solution.",
  },
  {
    q: "How do I order Valley Dry Fruits?",
    a: "Add your favourite products to the cart and send the order on WhatsApp. Our team will confirm the details with you there.",
  },
  {
    q: "Where is your office located?",
    a: `Our office is at ${siteConfig.address}.`,
  },
];

function FAQItem({ item, open, onToggle }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        open
          ? "border-gold/50 shadow-xl shadow-navy/10"
          : "border-navy/5 shadow-sm hover:border-gold/30"
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
      >
        <span
          className={`font-display text-base font-semibold sm:text-lg ${
            open ? "text-gold-dark" : "text-navy"
          }`}
        >
          {item.q}
        </span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            open ? "rotate-45 bg-gold text-navy" : "bg-navy/5 text-navy"
          }`}
        >
          <Plus size={18} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <p className="px-5 pb-6 text-sm leading-relaxed text-charcoal/70 sm:px-7 sm:text-base">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-6 lg:grid-cols-5 lg:gap-16">
        {/* Left */}
        <div className="lg:sticky lg:top-28 lg:col-span-2">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions?"
            highlight="We Have Answers"
            text="Quick answers to the things businesses and job seekers ask us most."
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 rounded-3xl bg-gradient-to-br from-navy to-navy-light p-7 shadow-xl shadow-navy/20"
          >
            <h3 className="font-display text-xl font-semibold text-white">
              Still have questions?
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Reach out and our team will help you directly.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={getWhatsAppLink("Hello Velnorix, I have a question.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3 text-sm font-semibold text-navy"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold"
              >
                <Mail size={18} className="text-gold" /> Email Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: accordion */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="space-y-4 lg:col-span-3"
        >
          {faqs.map((item, i) => (
            <motion.div
              key={item.q}
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <FAQItem
                item={item}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}