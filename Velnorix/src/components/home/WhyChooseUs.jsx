import { motion } from "framer-motion";
import {
  Layers,
  UserCheck,
  Globe,
  ShieldCheck,
  Clock,
  BadgeCheck,
  ClipboardList,
  Search,
  CheckCircle2,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { getAsset } from "../../utils/getAsset";

const features = [
  {
    icon: Layers,
    title: "Complete Workforce Range",
    text: "From unskilled labour to skilled technicians and managerial staff, all from one partner.",
  },
  {
    icon: UserCheck,
    title: "Careful Screening",
    text: "Candidates are shortlisted and matched to your requirement before they reach you.",
  },
  {
    icon: Globe,
    title: "India & Overseas Reach",
    text: "Recruitment and placement support for opportunities in India and abroad.",
  },
  {
    icon: ShieldCheck,
    title: "Trained Security Personnel",
    text: "Guards and security staff prepared through professional training programs.",
  },
  {
    icon: Clock,
    title: "Flexible Engagement",
    text: "Contractual or permanent hiring, shaped around your project and timeline.",
  },
  {
    icon: BadgeCheck,
    title: "One Trusted Partner",
    text: "Manpower, recruitment, security and Valley Dry Fruits, all under Velnorix.",
  },
];

const steps = [
  {
    icon: ClipboardList,
    title: "Share Your Requirement",
    text: "Tell us the roles, number of people and timeline you need.",
  },
  {
    icon: Search,
    title: "We Shortlist & Match",
    text: "We source, screen and match suitable candidates or trained staff.",
  },
  {
    icon: CheckCircle2,
    title: "Deploy & Support",
    text: "Selected manpower is deployed or placed, with follow-up support.",
  },
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function WhyChooseUs() {
  const bg = getAsset("why-bg");

  return (
    <section className="relative isolate overflow-hidden bg-navy-dark py-20 lg:py-28">
      {/* Background image */}
      {bg && (
        <img
          src={bg}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      {/* Overlay (halka kiya gaya: image zyada dikhegi) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-dark/75 via-navy-dark/55 to-navy-dark/75" />
      <div className="pointer-events-none absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          light
          eyebrow="Why Velnorix"
          title="Why Businesses Choose"
          highlight="Velnorix"
          text="We combine wide workforce coverage with a simple, responsive process, so you can focus on running your business."
        />

        {/* Feature cards */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                variants={itemVariants}
                className="group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-white/10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light shadow-lg shadow-gold/20 transition-transform duration-300 group-hover:rotate-6">
                  <Icon size={26} className="text-navy" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">
                  {f.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* How it works */}
        <div className="mt-20 lg:mt-24">
          <SectionHeading light eyebrow="How It Works" title="Simple Process," highlight="Quick Results" />

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative mt-12 grid gap-8 md:grid-cols-3"
          >
            {/* Connecting line (desktop) */}
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-gold/40 md:block" />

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
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-white/65 sm:text-base">
                    {s.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}