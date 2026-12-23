import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Scale,
  Clock,
  Award,
  Users,
  Briefcase,
  ShieldCheck,
  Leaf,
  Building2,
  MapPin,
  Mail,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import PageCTA from "../components/common/PageCTA";
import SectionHeading from "../components/common/SectionHeading";
import { getAsset } from "../utils/getAsset";
import { siteConfig } from "../data/siteConfig";

const objectives = [
  {
    icon: Users,
    title: "Manpower Supply",
    text: "Consultants, suppliers and providers of all types of manpower, including contractual, skilled, unskilled and trained labour, staff and managerial personnel.",
    path: "/services",
  },
  {
    icon: Briefcase,
    title: "Recruitment & Placement",
    text: "Recruitment and placement of managers, professionals, executives, skilled, semi-skilled and unskilled workers and technical personnel in India and abroad.",
    path: "/recruitment",
  },
  {
    icon: ShieldCheck,
    title: "Industrial & Security Manpower",
    text: "Manpower for industries and labour contractors, including security guards and bodyguards, with training for security personnel and industrial labour.",
    path: "/security",
  },
  {
    icon: Leaf,
    title: "Valley Dry Fruits",
    text: "Our e-commerce dry fruits brand, bringing premium quality dry fruits to customers.",
    path: "/shop",
  },
];

const values = [
  {
    icon: Scale,
    title: "Integrity",
    text: "We deal honestly and transparently with every client and candidate.",
  },
  {
    icon: Clock,
    title: "Reliability",
    text: "We stand by our commitments and respond when it matters.",
  },
  {
    icon: Award,
    title: "Professionalism",
    text: "We bring discipline and quality to every placement and deployment.",
  },
  {
    icon: Users,
    title: "People First",
    text: "We value both the businesses we serve and the people we place.",
  },
];

const profile = [
  { icon: Building2, label: "Company", value: siteConfig.name },
  {
    icon: Briefcase,
    label: "Business",
    value: "Manpower, Recruitment, Security & Valley Dry Fruits",
  },
  { icon: MapPin, label: "Address", value: siteConfig.address },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  const storyImg = getAsset("about-story");
  const brandImg = getAsset("about-brand");

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="People, Placement and"
        highlight="Protection"
        text="Velnorix Manpower Pvt Ltd is a Mohali-based company providing manpower, recruitment, security services and premium dry fruits."
        image="about-hero"
        crumb="About"
      />

      {/* Story */}
      <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-3xl border-2 border-gold/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-navy-light to-navy-dark shadow-2xl shadow-navy/20">
              {storyImg ? (
                <img
                  src={storyImg}
                  alt="Velnorix team"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Building2 size={64} className="text-white/15" />
                </div>
              )}
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-gold/30 bg-navy px-4 py-3 shadow-2xl shadow-navy/30 sm:left-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-light">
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

          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="A Trusted Partner for"
              highlight="Business & People"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/75 sm:text-lg"
            >
              <p>
                Velnorix Manpower Pvt Ltd works as consultants, suppliers and
                providers of all types of manpower, from contractual and
                skilled labour to staff and managerial personnel.
              </p>
              <p>
                We also act as placement, employment and recruitment agents,
                connecting employers with the right people in India and abroad,
                and we provide trained security personnel and training for
                security staff and industrial labour.
              </p>
              <p>
                Alongside our workforce services, our Valley Dry Fruits brand
                brings premium quality dry fruits to customers online.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-24">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-6 lg:grid-cols-2 lg:gap-8"
          >
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-light p-8 shadow-2xl shadow-navy/20 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/25 blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg">
                  <Target size={26} className="text-navy" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                  Our Mission
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">
                  To supply reliable, well-matched manpower and recruitment
                  solutions that help businesses grow and help people find the
                  right work.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl border border-gold/30 bg-cream p-8 shadow-2xl shadow-navy/10 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy shadow-lg">
                  <Eye size={26} className="text-gold-light" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy sm:text-3xl">
                  Our Vision
                </h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal/75 sm:text-lg">
                  To be a trusted name in manpower, recruitment and security
                  services, and a brand people rely on for quality dry fruits.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What we do */}
      <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Business"
            highlight="Objectives"
            text="Everything we do is built around supplying the right people and the right protection."
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 md:grid-cols-2"
          >
            {objectives.map((o, i) => {
              const Icon = o.icon;
              return (
                <motion.div key={o.title} variants={itemVariants}>
                  <Link
                    to={o.path}
                    className="group relative flex h-full gap-5 overflow-hidden rounded-3xl border border-navy/5 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/15 sm:p-8"
                  >
                    <span className="absolute right-6 top-4 font-display text-6xl font-bold text-navy/5 transition-colors duration-500 group-hover:text-gold/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg shadow-gold/30 transition-transform duration-500 group-hover:rotate-6">
                      <Icon size={26} className="text-navy" />
                    </div>
                    <div className="relative">
                      <h3 className="font-display text-xl font-semibold text-navy">
                        {o.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/70 sm:text-base">
                        {o.text}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">
                        Learn more
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1.5"
                        />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            light
            eyebrow="Our Values"
            title="What We"
            highlight="Stand For"
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={itemVariants}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-7 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-white/10"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg shadow-gold/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={28} className="text-navy" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {v.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Company profile */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-24">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Company Profile"
            title="Velnorix Manpower"
            highlight="at a Glance"
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-12 grid gap-4 sm:grid-cols-2"
          >
            {profile.map((p) => {
              const Icon = p.icon;
              const content = (
                <div className="flex items-start gap-4 rounded-2xl border border-navy/5 bg-cream p-6 transition-all duration-300 hover:border-gold/40 hover:shadow-lg hover:shadow-navy/10">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy">
                    <Icon size={22} className="text-gold-light" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                      {p.label}
                    </p>
                    <p className="mt-1 break-words text-base font-medium text-navy">
                      {p.value}
                    </p>
                  </div>
                </div>
              );
              return (
                <motion.div key={p.label} variants={itemVariants}>
                  {p.href ? <a href={p.href}>{content}</a> : content}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Valley Dry Fruits brand */}
      <section className="relative overflow-hidden bg-cream pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-navy/15 lg:grid-cols-2"
          >
            <div className="relative min-h-[260px] bg-gradient-to-br from-olive to-navy-dark lg:min-h-[420px]">
              {brandImg ? (
                <img
                  src={brandImg}
                  alt="Valley Dry Fruits"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Leaf size={72} className="text-white/15" />
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-olive/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                <Leaf size={14} /> Our Brand
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
                Valley <span className="text-gold">Dry Fruits</span>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-charcoal/75">
                Along with our workforce services, we run Valley Dry Fruits, an
                e-commerce brand for premium quality dry fruits.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Wide range of nuts, dried fruits and seeds",
                  "Easy ordering through cart and WhatsApp",
                  "Gift boxes and bulk enquiries welcome",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-charcoal/80">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-olive" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                to="/shop"
                className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-olive px-8 py-3.5 font-semibold text-white shadow-xl shadow-olive/25 transition-all hover:bg-olive-light"
              >
                Visit the Shop
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <PageCTA
        title="Let's work together"
        text="Whether you need manpower, recruitment, security or dry fruits, our team is ready to help."
        message="Hello Velnorix, I would like to know more about your services."
      />
    </>
  );
}