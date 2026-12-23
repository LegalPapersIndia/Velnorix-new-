import { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Globe,
  ClipboardList,
  Search,
  UserCheck,
  Send,
  Mail,
  MessageCircle,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";
import PageCTA from "../components/common/PageCTA";
import SectionHeading from "../components/common/SectionHeading";
import { getAsset } from "../utils/getAsset";
import { siteConfig, getWhatsAppLink } from "../data/siteConfig";
import ApplicationForm from "../components/forms/ApplicationForm";

const employerPoints = [
  "Managers, professionals and executives",
  "Skilled, semi-skilled and unskilled workforce",
  "Technical personnel for your projects",
  "Requirement-based shortlisting of candidates",
];

const seekerPoints = [
  "Openings from labour to managerial roles",
  "Placement opportunities in India and abroad",
  "Guidance from our recruitment team",
  "Simple application: just share your details",
];

const steps = [
  {
    icon: ClipboardList,
    title: "Share Requirement / Profile",
    text: "Employers share their hiring needs and candidates share their details.",
  },
  {
    icon: Search,
    title: "Screening & Shortlisting",
    text: "We screen profiles and shortlist the best matches for each role.",
  },
  {
    icon: UserCheck,
    title: "Interview & Selection",
    text: "Shortlisted candidates are connected with the employer for selection.",
  },
  {
    icon: CheckCircle2,
    title: "Placement",
    text: "Selected candidates are placed and supported through joining.",
  },
];

const categories = [
  "Managerial",
  "Professional / Executive",
  "Skilled Worker",
  "Semi-Skilled / Unskilled",
  "Technical",
  "Security",
  "Other",
];

const experiences = ["Fresher", "1-3 years", "3-5 years", "5+ years"];
const locations = ["India", "Abroad", "India or Abroad"];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  category: "",
  role: "",
  experience: "",
  location: "",
  message: "",
};

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const inputClass =
  "w-full rounded-xl border border-navy/10 bg-cream px-4 py-3 text-sm text-charcoal outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30";

function Field({ label, required, error, children }) {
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

function ApplyForm() {
  const [form, setForm] = useState(initialForm);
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
    if (!form.role.trim()) er.role = "Please enter the position you want";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

    const buildMessage = () =>
    [
      "Hello Velnorix, I want to apply for a job.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.category ? `Category: ${form.category}` : null,
      `Position: ${form.role}`,
      form.experience ? `Experience: ${form.experience}` : null,
      form.location ? `Preferred Location: ${form.location}` : null,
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
    const subject = encodeURIComponent(`Job Application - ${form.role}`);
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
            placeholder="Your full name"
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

      <Field label="Email" error={errors.email}>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          className={inputClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Job Category">
          <select
            value={form.category}
            onChange={update("category")}
            className={inputClass}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Position / Job Role" required error={errors.role}>
          <input
            type="text"
            value={form.role}
            onChange={update("role")}
            placeholder="e.g. Electrician, Accountant"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Experience">
          <select
            value={form.experience}
            onChange={update("experience")}
            className={inputClass}
          >
            <option value="">Select experience</option>
            {experiences.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred Location">
          <select
            value={form.location}
            onChange={update("location")}
            className={inputClass}
          >
            <option value="">Select location</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message (optional)">
        <textarea
          rows={3}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us a little about your skills or requirements"
          className={`${inputClass} resize-none`}
        />
      </Field>

      <div className="flex items-start gap-2.5 rounded-xl bg-gold/10 px-4 py-3 text-xs leading-relaxed text-charcoal/75">
        <Info size={16} className="mt-0.5 shrink-0 text-gold-dark" />
        Your details will open pre-filled in WhatsApp or your email app. You
        can attach your resume in the chat after that.
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
        >
          <MessageCircle size={18} />
          Apply on WhatsApp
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
          complete your application.
        </motion.p>
      )}
    </form>
  );
}

export default function Recruitment() {
  const abroadImg = getAsset("recruitment-abroad");
  const applyImg = getAsset("recruitment-apply");

  const scrollToApply = () =>
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <PageHero
        eyebrow="Recruitment & Placement"
        title="Right Talent for Employers,"
        highlight="Right Jobs for Candidates"
        text="We act as recruitment, placement and employment agents for managers, professionals, executives and skilled and unskilled workforce, in India and abroad."
        image="recruitment-hero"
        crumb="Recruitment"
      />

      {/* Employers & Job seekers */}
      <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Who We Help"
            title="Recruitment That Works for"
            highlight="Both Sides"
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8"
          >
            {/* Employers */}
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-light p-8 shadow-2xl shadow-navy/20 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/25 blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg">
                  <Building2 size={26} className="text-navy" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                  For Employers
                </h3>
                <p className="mt-3 text-white/70">
                  Need the right people for your business? Tell us what you
                  need and we will find suitable candidates.
                </p>
                <ul className="mt-6 space-y-3">
                  {employerPoints.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-white/85">
                      <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-7 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25"
                >
                  Share Your Requirement
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>

            {/* Job seekers */}
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl border border-gold/30 bg-white p-8 shadow-2xl shadow-navy/10 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/15 blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy shadow-lg">
                  <Briefcase size={26} className="text-gold-light" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy sm:text-3xl">
                  For Job Seekers
                </h3>
                <p className="mt-3 text-charcoal/70">
                  Looking for a job in India or abroad? Share your profile and
                  our team will guide you.
                </p>
                <ul className="mt-6 space-y-3">
                  {seekerPoints.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-charcoal/80">
                      <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={scrollToApply}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white shadow-xl shadow-navy/20 transition-all hover:bg-navy-light"
                >
                  Apply Now
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            light
            eyebrow="Our Process"
            title="How Recruitment"
            highlight="Works"
            text="A clear, simple process from the first enquiry to successful placement."
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden border-t-2 border-dashed border-gold/40 lg:block" />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  variants={itemVariants}
                  className="relative text-center"
                >
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-navy shadow-xl shadow-gold/20">
                    <Icon size={30} className="text-gold-light" />
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-white/65">
                    {s.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* India & Abroad */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-3xl border-2 border-gold/40" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-navy-light to-navy-dark shadow-2xl shadow-navy/20">
              {abroadImg ? (
                <img
                  src={abroadImg}
                  alt="Placement opportunities in India and abroad"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Globe size={64} className="text-white/15" />
                </div>
              )}
            </div>
          </motion.div>

          <div>
            <SectionHeading
              align="left"
              eyebrow="India & Abroad"
              title="Opportunities Across"
              highlight="Borders"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
                Our recruitment and placement services connect candidates with
                employers in India and abroad, across managerial, professional,
                skilled, semi-skilled and unskilled roles.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm leading-relaxed text-charcoal/80">
                <Info size={20} className="mt-0.5 shrink-0 text-gold-dark" />
                Overseas opportunities depend on employer demand, destination
                country requirements and candidate eligibility. Our team will
                guide you on what is currently available.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Apply form */}
      <section
        id="apply"
        className="relative scroll-mt-24 overflow-hidden bg-cream py-20 lg:py-28"
      >
        <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Apply Now"
            title="Start Your"
            highlight="Career Journey"
            text="Fill in your details and our recruitment team will get in touch with you."
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-14 grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-navy/15 lg:grid-cols-5"
          >
            {/* Left panel */}
            <div className="relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden bg-navy-dark p-8 sm:p-10 lg:col-span-2">
              {applyImg && (
                <img
                  src={applyImg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-20 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-navy-dark/30" />

              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Your next opportunity starts here
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Share your details and we will connect you with suitable
                openings in India and abroad.
              </p>
              <div className="mt-6 space-y-3 text-sm text-white/80">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-gold-light"
                >
                  <Mail size={18} className="shrink-0 text-gold" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
                <a
                  href={getWhatsAppLink("Hello Velnorix, I am looking for a job.")}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold-light"
                >
                  <MessageCircle size={18} className="shrink-0 text-gold" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="p-6 sm:p-10 lg:col-span-3">
              <ApplicationForm />
            </div>
          </motion.div>
        </div>
      </section>

      <PageCTA
        title="Looking to hire?"
        text="Tell us the roles and number of people you need and we will shortlist the right candidates."
        message="Hello Velnorix, I want to hire staff for my business."
      />
    </>
  );
}