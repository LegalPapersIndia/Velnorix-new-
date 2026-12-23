import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  HardHat,
  UserCog,
  Briefcase,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { getWhatsAppLink } from "../../data/siteConfig";

const services = [
  {
    icon: Users,
    title: "Contractual Manpower",
    text: "Flexible contract-based workforce for industries, projects and seasonal demand, managed end to end.",
    path: "/services",
  },
  {
    icon: HardHat,
    title: "Skilled & Unskilled Labour",
    text: "Trained, semi-skilled and unskilled workers and technical personnel for factories, warehouses and sites.",
    path: "/services",
  },
  {
    icon: UserCog,
    title: "Managerial & Executive Staffing",
    text: "Managers, professionals and executives sourced for leadership and specialised roles in your business.",
    path: "/services",
  },
  {
    icon: Briefcase,
    title: "Recruitment & Placement",
    text: "Recruitment and placement agent services for employers and job seekers, in India and abroad.",
    path: "/recruitment",
  },
  {
    icon: ShieldCheck,
    title: "Security Guards & Bodyguards",
    text: "Disciplined security guards and bodyguards for industries, offices, establishments and personal protection.",
    path: "/security",
  },
  {
    icon: GraduationCap,
    title: "Security & Industrial Training",
    text: "Professional training programs for security personnel, guards and industrial labour manpower.",
    path: "/security",
  },
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Link
        to={service.path}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/5 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/20 sm:p-8"
      >
        {/* Hover fill */}
        <div className="absolute inset-0 translate-y-full bg-gradient-to-br from-navy to-navy-light transition-transform duration-500 ease-out group-hover:translate-y-0" />

        {/* Big number */}
        <span className="absolute right-6 top-5 font-display text-6xl font-bold text-navy/5 transition-colors duration-500 group-hover:text-white/10">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative z-10 flex h-full flex-col">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg shadow-gold/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
            <Icon size={26} className="text-navy" />
          </div>

          <h3 className="mt-6 font-display text-xl font-semibold text-navy transition-colors duration-500 group-hover:text-white">
            {service.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70 transition-colors duration-500 group-hover:text-white/70 sm:text-base">
            {service.text}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark transition-colors duration-500 group-hover:text-gold-light">
            Learn more
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ServicesOverview() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      {/* Soft background glows */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-navy/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Complete Workforce Solutions"
          highlight="Under One Roof"
          text="From contractual labour to executive hiring and trained security personnel, Velnorix Manpower supports businesses with the right people, across India and abroad."
        />

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </motion.div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-navy-dark via-navy to-navy-light px-6 py-10 sm:px-12 sm:py-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/25 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Need manpower for your business?
              </h3>
              <p className="mt-2 max-w-xl text-white/70">
                Tell us your requirement and our team will get back to you with
                the right workforce solution.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-7 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
              >
                Get a Free Quote
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <a
                href={getWhatsAppLink(
                  "Hello Velnorix, I need manpower for my business."
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-all hover:border-gold hover:bg-white/10"
              >
                <MessageCircle size={18} className="text-gold" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}