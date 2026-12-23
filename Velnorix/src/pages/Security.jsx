import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  UserCheck,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Factory,
  Building2,
  Warehouse,
  Home,
  CalendarDays,
  Store,
  Mail,
  MessageCircle,
  Info,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import PageCTA from "../components/common/PageCTA";
import SectionHeading from "../components/common/SectionHeading";
import { Field, inputClass } from "../components/common/FormField";
import { getAsset } from "../utils/getAsset";
import { siteConfig, getWhatsAppLink } from "../data/siteConfig";
import SecurityEnquiryForm from "../components/forms/SecurityEnquiryForm";

const services = [
  {
    icon: ShieldCheck,
    image: "security-guards",
    title: "Security Guards",
    text: "Uniformed, disciplined guards for the safety of your premises, people and property.",
    points: [
      "Gate, access control and patrolling duties",
      "Deployment as per your site requirement",
      "Professional and disciplined conduct",
    ],
  },
  {
    icon: UserCheck,
    image: "security-bodyguard",
    title: "Bodyguards",
    text: "Personal protection for individuals, executives and families, handled with discretion.",
    points: [
      "Close protection and escort support",
      "Discreet and professional personnel",
      "Arranged around your schedule and needs",
    ],
  },
  {
    icon: GraduationCap,
    image: "security-training",
    title: "Security & Industrial Training",
    text: "Training for security personnel, guards and industrial labour manpower.",
    points: [
      "Training for security guards and personnel",
      "Training for industrial labour manpower",
      "Practical, duty-focused sessions",
    ],
  },
];

const modules = [
  "Duties, discipline & professional conduct",
  "Access control & patrolling",
  "Fire safety & emergency awareness",
  "Communication & incident reporting",
  "Visitor & vehicle handling",
  "Workplace safety for industrial labour",
];

const sites = [
  { icon: Factory, label: "Industries & Factories" },
  { icon: Building2, label: "Corporate Offices" },
  { icon: Warehouse, label: "Warehouses" },
  { icon: Store, label: "Commercial Complexes" },
  { icon: Home, label: "Residential Societies" },
  { icon: CalendarDays, label: "Events & Gatherings" },
];

const serviceOptions = [
  "Security Guards",
  "Bodyguards",
  "Security Training",
  "Industrial Labour Training",
  "Other",
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const scrollToForm = () =>
  document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });

function ServiceCard({ service }) {
  const Icon = service.icon;
  const src = getAsset(service.image);

  return (
    <motion.div
      variants={itemVariants}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/5 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/15"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-navy-light to-navy-dark">
        {src ? (
          <img
            src={src}
            alt={service.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Icon size={56} className="text-white/15" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent" />
        <div className="absolute -bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-xl shadow-gold/30 transition-transform duration-500 group-hover:rotate-6">
          <Icon size={26} className="text-navy" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-10 sm:p-8 sm:pt-11">
        <h3 className="font-display text-xl font-semibold text-navy sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
          {service.text}
        </p>
        <ul className="mt-5 flex-1 space-y-2.5">
          {service.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-charcoal/80">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
              {p}
            </li>
          ))}
        </ul>
        <button
          onClick={scrollToForm}
          className="group/btn mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark transition-colors hover:text-navy"
        >
          Request This Service
          <ArrowRight
            size={16}
            className="transition-transform group-hover/btn:translate-x-1.5"
          />
        </button>
      </div>
    </motion.div>
  );
}

function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    count: "",
    location: "",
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
    if (!form.service) er.service = "Please select a service";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const buildMessage = () =>
    [
      "Hello Velnorix, I need security services.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.count ? `Personnel Required: ${form.count}` : null,
      form.location ? `Location: ${form.location}` : null,
      form.message ? `Message: ${form.message}` : null,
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
    const subject = encodeURIComponent(`Security Enquiry - ${form.service}`);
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
        <Field label="Service Needed" required error={errors.service}>
          <select
            value={form.service}
            onChange={update("service")}
            className={inputClass}
          >
            <option value="">Select service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Number of Personnel">
          <input
            type="number"
            min="1"
            value={form.count}
            onChange={update("count")}
            placeholder="e.g. 5"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Location / City">
        <input
          type="text"
          value={form.location}
          onChange={update("location")}
          placeholder="Where do you need the service?"
          className={inputClass}
        />
      </Field>

      <Field label="Message (optional)">
        <textarea
          rows={3}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us about your requirement"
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
          Enquire on WhatsApp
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

export default function Security() {
  const drillImg = getAsset("security-drill");

  return (
    <>
      <PageHero
        eyebrow="Security Services"
        title="Trained Security Personnel You Can"
        highlight="Rely On"
        text="Security guards, bodyguards and professional training for security personnel and industrial labour, for industries, businesses and individuals."
        image="security-hero"
        crumb="Security"
      />

      {/* Services */}
      <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="What We Offer"
            title="Security Solutions for"
            highlight="Every Need"
            text="From site security to personal protection and training, we provide the people and the preparation."
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {services.map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Training */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              light
              align="left"
              eyebrow="Training"
              title="Prepared Before They"
              highlight="Are Posted"
              text="We provide training to security personnel, guards and industrial labour manpower, so they are ready for the duties they take up."
            />

            <motion.ul
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-8 grid gap-3 sm:grid-cols-2"
            >
              {modules.map((m) => (
                <motion.li
                  key={m}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 },
                  }}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 backdrop-blur-sm"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                  {m}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-3xl border-2 border-gold/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-navy-light to-navy-dark shadow-2xl shadow-black/40 lg:aspect-[5/6]">
              {drillImg ? (
                <img
                  src={drillImg}
                  alt="Security training session"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <GraduationCap size={64} className="text-white/15" />
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Where we serve */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Where We Serve"
            title="Security for"
            highlight="Every Setting"
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-6"
          >
            {sites.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  variants={itemVariants}
                  className="group flex flex-col items-center rounded-3xl border border-navy/5 bg-cream p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl hover:shadow-navy/10 sm:p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-gold group-hover:to-gold-light">
                    <Icon
                      size={26}
                      className="text-gold-light transition-colors duration-300 group-hover:text-navy"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-navy">
                    {s.label}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Enquiry form */}
      <section
        id="enquire"
        className="relative scroll-mt-24 overflow-hidden bg-cream py-20 lg:py-28"
      >
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Request Security"
            highlight="Services"
            text="Tell us what you need and our team will get back to you."
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-14 grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-navy/15 lg:grid-cols-5"
          >
            <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-navy to-navy-light p-8 sm:p-10 lg:col-span-2">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/25 blur-3xl" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Safety you can trust
                </h3>
                <ul className="mt-6 space-y-4 text-sm text-white/80">
                  {[
                    "Guards, bodyguards and training under one roof",
                    "Personnel deployed as per your requirement",
                    "Direct support from our Mohali team",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm text-white/80">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-gold-light"
                  >
                    <Mail size={18} className="shrink-0 text-gold" />
                    <span className="break-all">{siteConfig.email}</span>
                  </a>
                  <a
                    href={getWhatsAppLink("Hello Velnorix, I need security services.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-gold-light"
                  >
                    <MessageCircle size={18} className="shrink-0 text-gold" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:col-span-3">
                            <SecurityEnquiryForm />
            </div>
          </motion.div>
        </div>
      </section>

      <PageCTA
        title="Need trained security personnel?"
        text="Share your requirement and our team will arrange the right guards or training for you."
        message="Hello Velnorix, I need security services."
      />
    </>
  );
}