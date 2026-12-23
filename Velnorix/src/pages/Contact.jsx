import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Info,
  Navigation,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { Field, inputClass } from "../components/common/FormField";
import { siteConfig, getWhatsAppLink } from "../data/siteConfig";
import ContactEnquiryForm from "../components/forms/ContactEnquiryForm";

const mapQuery = encodeURIComponent(siteConfig.address);
const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const infoCards = [
  {
    icon: MapPin,
    title: "Visit Us",
    text: siteConfig.address,
    action: "Get Directions",
    href: directionsUrl,
    external: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    text: siteConfig.email,
    action: "Send an Email",
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Chat with our team for a quick response.",
    action: "Start Chat",
    href: getWhatsAppLink("Hello Velnorix, I need some information."),
    external: true,
  },
];

const enquiryTypes = [
  "Manpower Supply",
  "Recruitment & Placement",
  "Security Services",
  "Valley Dry Fruits / Bulk Orders",
  "Other",
];

const nextSteps = [
  "Send us your enquiry on WhatsApp or email",
  "Our team reviews your requirement",
  "We get back to you with the right solution",
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    type: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    const digits = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (digits.length !== 10) er.phone = "Enter a valid 10-digit phone number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      er.email = "Enter a valid email address";
    if (!form.type) er.type = "Please select an enquiry type";
    if (!form.message.trim()) er.message = "Please tell us your requirement";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const buildMessage = () =>
    [
      "Hello Velnorix, I have an enquiry.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.company ? `Company: ${form.company}` : null,
      `Enquiry Type: ${form.type}`,
      `Message: ${form.message}`,
    ]
      .filter((line) => line !== null)
      .join("\n");

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(getWhatsAppLink(buildMessage()), "_blank", "noopener");
    setSent(true);
  };

  const handleEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(`Enquiry - ${form.type}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleWhatsApp} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone Number" required error={errors.phone}>
          <input
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="10-digit mobile number"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            className={inputClass}
          />
        </Field>
        <Field label="Company / Organisation">
          <input
            type="text"
            value={form.company}
            onChange={update("company")}
            placeholder="Your company name"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Enquiry Type" required error={errors.type}>
        <select
          value={form.type}
          onChange={update("type")}
          className={inputClass}
        >
          <option value="">Select enquiry type</option>
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Your Message" required error={errors.message}>
        <textarea
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us about your requirement (roles, number of people, location, timeline)"
          className={`${inputClass} resize-none`}
        />
      </Field>

      <div className="flex items-start gap-2.5 rounded-xl bg-gold/10 px-4 py-3 text-xs leading-relaxed text-charcoal/75">
        <Info size={16} className="mt-0.5 shrink-0 text-gold-dark" />
        Your details will open pre-filled in WhatsApp or your email app. Our
        team will get back to you after you send.
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
        >
          <MessageCircle size={18} />
          Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmail}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white shadow-lg shadow-navy/20 transition-all hover:bg-navy-light"
        >
          <Mail size={18} />
          Send via Email
        </button>
      </div>

      {sent && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl bg-olive/10 px-4 py-3 text-sm font-medium text-olive"
        >
          <CheckCircle2 size={18} />
          Details are ready. Please press Send in WhatsApp / your email app to
          complete your enquiry.
        </motion.p>
      )}
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your"
        highlight="Requirement"
        text="Manpower, recruitment, security or dry fruits, share what you need and our Mohali team will get back to you."
        image="contact-hero"
        crumb="Contact"
      />

      {/* Info cards */}
      <section className="relative z-10 -mt-8 bg-cream pt-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-5 md:grid-cols-3"
          >
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.title}
                  variants={itemVariants}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noreferrer" : undefined}
                  className="group flex flex-col rounded-3xl border border-navy/5 bg-white p-7 shadow-xl shadow-navy/10 transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-2xl hover:shadow-navy/20"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg shadow-gold/30 transition-transform duration-500 group-hover:rotate-6">
                    <Icon size={26} className="text-navy" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-charcoal/70">
                    {card.text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">
                    {card.action}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1.5"
                    />
                  </span>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Send an Enquiry"
            title="Tell Us What You"
            highlight="Need"
            text="Fill in the form and send it to us on WhatsApp or email."
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-14 grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-navy/15 lg:grid-cols-5"
          >
            {/* Info panel */}
            <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-navy to-navy-light p-8 sm:p-10 lg:col-span-2">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/25 blur-3xl" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  What happens next?
                </h3>
                <ol className="mt-6 space-y-5">
                  {nextSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-light text-sm font-bold text-navy">
                        {i + 1}
                      </span>
                      <span className="pt-1.5 text-sm text-white/80">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm text-white/80">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                    Quick Links
                  </p>
                  <Link
                    to="/recruitment"
                    className="flex items-center gap-2 transition-colors hover:text-gold-light"
                  >
                    <ArrowRight size={14} className="text-gold" /> Apply for a job
                  </Link>
                  <Link
                    to="/security"
                    className="flex items-center gap-2 transition-colors hover:text-gold-light"
                  >
                    <ArrowRight size={14} className="text-gold" /> Security services
                  </Link>
                  <Link
                    to="/shop"
                    className="flex items-center gap-2 transition-colors hover:text-gold-light"
                  >
                    <ArrowRight size={14} className="text-gold" /> Shop Valley Dry Fruits
                  </Link>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-6 sm:p-10 lg:col-span-3">
                            <ContactEnquiryForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="relative bg-white pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Find Us"
            title="Our Office in"
            highlight="Mohali"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mt-12 overflow-hidden rounded-3xl border border-navy/5 shadow-2xl shadow-navy/15"
          >
            <iframe
              title="Velnorix Manpower office location"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 sm:h-[420px] lg:h-[480px]"
            />

            <div className="border-t border-navy/5 bg-white p-5 sm:p-6 lg:absolute lg:bottom-6 lg:left-6 lg:w-80 lg:rounded-2xl lg:border lg:shadow-2xl lg:shadow-navy/20">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-gold-light">
                  <MapPin size={22} className="text-navy" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {siteConfig.shortName} Manpower
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                    {siteConfig.address}
                  </p>
                </div>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                <Navigation size={16} />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}