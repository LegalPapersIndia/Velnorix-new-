import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Users,
  HardHat,
  UserCog,
  Factory,
  Wrench,
  Cog,
  Briefcase,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import PageCTA from "../components/common/PageCTA";
import SectionHeading from "../components/common/SectionHeading";
import { getAsset } from "../utils/getAsset";

const services = [
  {
    icon: Users,
    image: "service-contractual",
    title: "Contractual Manpower",
    text: "Flexible contract-based workforce for industries, projects and seasonal requirements, deployed according to your needs.",
    points: [
      "Project-based and seasonal staffing",
      "Flexible contract duration",
      "Workforce deployed as per your requirement",
      "Easy scaling up or down as needs change",
    ],
  },
  {
    icon: HardHat,
    image: "service-labour",
    title: "Skilled, Semi-Skilled & Unskilled Labour",
    text: "Trained and reliable workers for factories, warehouses, workshops and sites, from helpers to technical personnel.",
    points: [
      "Skilled and trained labour for technical work",
      "Semi-skilled and unskilled workers for daily operations",
      "Technical personnel for plants and sites",
      "Workers matched to the job you need done",
    ],
  },
  {
    icon: UserCog,
    image: "service-managerial",
    title: "Managerial & Professional Staffing",
    text: "Managers, professionals and executives sourced for leadership and specialised roles in your organisation.",
    points: [
      "Managers and team leaders",
      "Professionals and executives",
      "Staff matched to your business needs",
      "Support for both new and replacement hiring",
    ],
  },
  {
    icon: Factory,
    image: "service-industry",
    title: "Manpower for Industries & Labour Contractors",
    text: "We provide manpower to industries and labour contractors, including security services and industrial labour manpower.",
    points: [
      "Industrial labour manpower supply",
      "Support for labour contractors",
      "Trained security guards and personnel",
      "Training for industrial labour manpower",
    ],
  },
];

const categories = [
  { icon: Wrench, label: "Skilled Labour" },
  { icon: HardHat, label: "Semi-Skilled Workers" },
  { icon: Users, label: "Unskilled Workers" },
  { icon: Cog, label: "Technical Personnel" },
  { icon: UserCog, label: "Managers" },
  { icon: Briefcase, label: "Executives" },
  { icon: GraduationCap, label: "Professionals" },
  { icon: ShieldCheck, label: "Security Personnel" },
];

function ServiceRow({ service, index }) {
  const Icon = service.icon;
  const src = getAsset(service.image);
  const reverse = index % 2 === 1;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`relative ${reverse ? "lg:order-2" : ""}`}
      >
        <div
          className={`pointer-events-none absolute -bottom-4 h-full w-full rounded-3xl border-2 border-gold/40 ${
            reverse ? "-left-4" : "-right-4"
          }`}
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-navy-light to-navy-dark shadow-2xl shadow-navy/20">
          {src ? (
            <img
              src={src}
              alt={service.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Icon size={56} className="text-white/15" />
            </div>
          )}
          <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light font-display text-lg font-bold text-navy shadow-lg">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={reverse ? "lg:order-1" : ""}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy shadow-lg shadow-navy/20">
          <Icon size={26} className="text-gold-light" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-navy sm:text-3xl">
          {service.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-charcoal/75 sm:text-lg">
          {service.text}
        </p>

        <ul className="mt-6 space-y-3">
          {service.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-charcoal/80">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
              {point}
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-white shadow-xl shadow-navy/20 transition-all hover:bg-navy-light"
        >
          Request This Service
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </motion.div>
    </div>
  );
}

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Manpower Services Built for"
        highlight="Your Business"
        text="From contractual and skilled labour to managerial staffing, Velnorix Manpower supplies the right people for industries and businesses."
        image="services-hero"
        crumb="Services"
      />

      {/* Detailed services */}
      <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl space-y-20 px-5 sm:px-6 lg:space-y-28">
          {services.map((service, i) => (
            <ServiceRow key={service.title} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Manpower categories */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading
            light
            eyebrow="Our Workforce"
            title="Manpower We"
            highlight="Supply"
            text="Whatever your requirement, we can help you find the right kind of workforce."
          />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
          >
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.label}
                  variants={itemVariants}
                  className="group flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-white/10 sm:p-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg shadow-gold/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 sm:h-16 sm:w-16">
                    <Icon size={28} className="text-navy" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white sm:text-lg">
                    {cat.label}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <PageCTA />
    </>
  );
}