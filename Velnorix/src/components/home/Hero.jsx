// // import { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import { AnimatePresence, motion } from "framer-motion";
// // import {
// //   ArrowRight,
// //   Users,
// //   Briefcase,
// //   ShieldCheck,
// //   Leaf,
// //   CheckCircle2,
// //   ChevronDown,
// // } from "lucide-react";

// // const rotatingWords = ["Manpower", "Recruitment", "Security"];

// // const serviceCards = [
// //   {
// //     icon: Users,
// //     title: "Manpower Supply",
// //     text: "Skilled, semi-skilled & unskilled workforce",
// //     path: "/services",
// //     accent: "from-gold to-gold-light",
// //   },
// //   {
// //     icon: Briefcase,
// //     title: "Recruitment",
// //     text: "Placements across India & abroad",
// //     path: "/recruitment",
// //     accent: "from-gold to-gold-light",
// //   },
// //   {
// //     icon: ShieldCheck,
// //     title: "Security Services",
// //     text: "Trained guards & security personnel",
// //     path: "/security",
// //     accent: "from-gold to-gold-light",
// //   },
// //   {
// //     icon: Leaf,
// //     title: "Valley Dry Fruits",
// //     text: "Premium quality dry fruits, delivered fresh",
// //     path: "/shop",
// //     accent: "from-olive-light to-olive",
// //   },
// // ];

// // const highlights = [
// //   "Contractual & permanent staffing",
// //   "India & overseas placements",
// //   "Trained security personnel",
// // ];

// // const container = {
// //   hidden: {},
// //   show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
// // };

// // const fadeUp = {
// //   hidden: { opacity: 0, y: 30 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// // };

// // function RotatingWord() {
// //   const [index, setIndex] = useState(0);

// //   useEffect(() => {
// //     const id = setInterval(
// //       () => setIndex((i) => (i + 1) % rotatingWords.length),
// //       2600
// //     );
// //     return () => clearInterval(id);
// //   }, []);

// //   return (
// //     <span className="relative block h-[1.2em] overflow-hidden">
// //       <AnimatePresence mode="wait">
// //         <motion.span
// //           key={rotatingWords[index]}
// //           initial={{ y: "100%", opacity: 0 }}
// //           animate={{ y: 0, opacity: 1 }}
// //           exit={{ y: "-100%", opacity: 0 }}
// //           transition={{ duration: 0.5, ease: "easeInOut" }}
// //           className="block bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text text-transparent"
// //         >
// //           {rotatingWords[index]}
// //         </motion.span>
// //       </AnimatePresence>
// //     </span>
// //   );
// // }

// // function ServiceCard({ card, index }) {
// //   const Icon = card.icon;
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 40 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       transition={{ delay: 0.6 + index * 0.15, duration: 0.7, ease: "easeOut" }}
// //       className={index % 2 === 1 ? "sm:translate-y-10" : ""}
// //     >
// //       <motion.div
// //         animate={{ y: [0, -10, 0] }}
// //         transition={{
// //           duration: 4 + index * 0.6,
// //           repeat: Infinity,
// //           ease: "easeInOut",
// //         }}
// //       >
// //         <Link
// //           to={card.path}
// //           className="group block rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-white/10 sm:p-6"
// //         >
// //           <div
// //             className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} shadow-lg`}
// //           >
// //             <Icon size={24} className="text-navy" />
// //           </div>
// //           <h3 className="font-display text-lg font-semibold text-white">
// //             {card.title}
// //           </h3>
// //           <p className="mt-1.5 text-sm leading-relaxed text-white/60">
// //             {card.text}
// //           </p>
// //           <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold-light">
// //             Learn more
// //             <ArrowRight
// //               size={14}
// //               className="transition-transform group-hover:translate-x-1"
// //             />
// //           </span>
// //         </Link>
// //       </motion.div>
// //     </motion.div>
// //   );
// // }

// // export default function Hero() {
// //   return (
// //     <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light">
// //       {/* Background decoration */}
// //       <div className="pointer-events-none absolute inset-0 -z-10">
// //         <div
// //           className="absolute inset-0 opacity-[0.07]"
// //           style={{
// //             backgroundImage:
// //               "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
// //             backgroundSize: "56px 56px",
// //           }}
// //         />
// //         <motion.div
// //           animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.4, 0.25] }}
// //           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
// //           className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/30 blur-3xl"
// //         />
// //         <motion.div
// //           animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.35, 0.2] }}
// //           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
// //           className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-navy-light blur-3xl"
// //         />
// //       </div>

// //       <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-36 pt-32 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:pb-44 lg:pt-48">
// //         {/* Left content */}
// //         <motion.div variants={container} initial="hidden" animate="show">
// //           <motion.div
// //             variants={fadeUp}
// //             className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light"
// //           >
// //             <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
// //             Mohali&apos;s Trusted Workforce Partner
// //           </motion.div>

// //           <motion.h1
// //             variants={fadeUp}
// //             className="mt-6 font-display text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl"
// //           >
// //             Your Trusted Partner for
// //             <RotatingWord />
// //             <span className="block">Solutions</span>
// //           </motion.h1>

// //           <motion.p
// //             variants={fadeUp}
// //             className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
// //           >
// //             Velnorix Manpower provides skilled and unskilled workforce,
// //             recruitment and placement services, and trained security personnel
// //             for industries and businesses, in India and abroad.
// //           </motion.p>

// //           <motion.ul variants={fadeUp} className="mt-6 space-y-2.5">
// //             {highlights.map((item) => (
// //               <li
// //                 key={item}
// //                 className="flex items-center gap-2.5 text-sm text-white/80"
// //               >
// //                 <CheckCircle2 size={18} className="shrink-0 text-gold" />
// //                 {item}
// //               </li>
// //             ))}
// //           </motion.ul>

// //           <motion.div
// //             variants={fadeUp}
// //             className="mt-9 flex flex-col gap-4 sm:flex-row"
// //           >
// //             <Link
// //               to="/services"
// //               className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
// //             >
// //               Explore Services
// //               <ArrowRight
// //                 size={18}
// //                 className="transition-transform group-hover:translate-x-1"
// //               />
// //             </Link>
// //             <Link
// //               to="/contact"
// //               className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-3.5 font-semibold text-white transition-all hover:border-gold hover:bg-white/5"
// //             >
// //               Get a Free Quote
// //             </Link>
// //           </motion.div>
// //         </motion.div>

// //         {/* Right: floating service cards */}
// //         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:pl-6">
// //           {serviceCards.map((card, i) => (
// //             <ServiceCard key={card.title} card={card} index={i} />
// //           ))}
// //         </div>
// //       </div>

// //       {/* Scroll indicator (desktop) */}
// //       <motion.div
// //         animate={{ y: [0, 8, 0] }}
// //         transition={{ duration: 2, repeat: Infinity }}
// //         className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 text-white/40 lg:block"
// //       >
// //         <ChevronDown size={28} />
// //       </motion.div>

// //       {/* Bottom wave into cream */}
// //       <svg
// //         className="absolute bottom-0 left-0 w-full fill-cream"
// //         viewBox="0 0 1440 120"
// //         preserveAspectRatio="none"
// //         aria-hidden="true"
// //       >
// //         <path d="M0,64 C240,120 480,0 720,40 C960,80 1200,110 1440,50 L1440,120 L0,120 Z" />
// //       </svg>
// //       <div className="h-[60px] sm:h-[80px]" aria-hidden="true" />
// //     </section>
// //   );
// // }



// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowRight,
//   Users,
//   Briefcase,
//   ShieldCheck,
//   Leaf,
//   CheckCircle2,
//   ChevronDown,
//   BadgeCheck,
// } from "lucide-react";

// /*
//   Images yahan se auto-load hoti hain: src/Asset/hero-*.{jpg,jpeg,png,webp}
//   Agar image nahi mili to gradient placeholder dikhega (site break nahi hogi).
// */
// const heroImages = import.meta.glob("../../Asset/hero-*.{jpg,jpeg,png,webp}", {
//   eager: true,
//   import: "default",
// });

// const getImage = (name) => {
//   const key = Object.keys(heroImages).find((k) => k.includes(`/${name}.`));
//   return key ? heroImages[key] : null;
// };

// const rotatingWords = ["Manpower", "Recruitment", "Security"];

// const tiles = {
//   manpower: {
//     file: "hero-manpower",
//     icon: Users,
//     title: "Manpower Supply",
//     text: "Skilled & unskilled workforce",
//     path: "/services",
//     aspect: "aspect-[4/5]",
//     accent: "from-gold to-gold-light",
//   },
//   recruitment: {
//     file: "hero-recruitment",
//     icon: Briefcase,
//     title: "Recruitment",
//     text: "India & overseas placements",
//     path: "/recruitment",
//     aspect: "aspect-[4/3]",
//     accent: "from-gold to-gold-light",
//   },
//   security: {
//     file: "hero-security",
//     icon: ShieldCheck,
//     title: "Security Services",
//     text: "Trained guards & personnel",
//     path: "/security",
//     aspect: "aspect-[4/3]",
//     accent: "from-gold to-gold-light",
//   },
//   dryfruits: {
//     file: "hero-dryfruits",
//     icon: Leaf,
//     title: "Valley Dry Fruits",
//     text: "Premium quality, delivered fresh",
//     path: "/shop",
//     aspect: "aspect-[4/5]",
//     accent: "from-olive-light to-olive",
//   },
// };

// const leftColumn = ["manpower", "security"];
// const rightColumn = ["recruitment", "dryfruits"];

// const highlights = [
//   "Contractual & permanent staffing",
//   "India & overseas placements",
//   "Trained security personnel",
// ];

// const container = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };

// function RotatingWord() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const id = setInterval(
//       () => setIndex((i) => (i + 1) % rotatingWords.length),
//       2600
//     );
//     return () => clearInterval(id);
//   }, []);

//   return (
//     <span className="relative block h-[1.2em] overflow-hidden">
//       <AnimatePresence mode="wait">
//         <motion.span
//           key={rotatingWords[index]}
//           initial={{ y: "100%", opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: "-100%", opacity: 0 }}
//           transition={{ duration: 0.5, ease: "easeInOut" }}
//           className="block bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text text-transparent"
//         >
//           {rotatingWords[index]}
//         </motion.span>
//       </AnimatePresence>
//     </span>
//   );
// }

// function ImageTile({ tile, delay }) {
//   const Icon = tile.icon;
//   const src = getImage(tile.file);

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50, scale: 0.95 }}
//       animate={{ opacity: 1, y: 0, scale: 1 }}
//       transition={{ delay, duration: 0.8, ease: "easeOut" }}
//     >
//       <Link
//         to={tile.path}
//         className={`group relative block ${tile.aspect} overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-navy-light to-navy-dark shadow-2xl shadow-black/40 sm:rounded-3xl`}
//       >
//         {src ? (
//           <img
//             src={src}
//             alt={tile.title}
//             loading="eager"
//             decoding="async"
//             className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//           />
//         ) : (
//           <div className="absolute inset-0 flex items-center justify-center">
//             <Icon size={56} className="text-white/10" />
//           </div>
//         )}

//         {/* Overlay for text readability */}
//         <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/20 to-transparent" />
//         <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/0 transition-all duration-300 group-hover:ring-gold/60 sm:rounded-3xl" />

//         {/* Label */}
//         <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-3 sm:p-5">
//           <div
//             className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${tile.accent} shadow-lg sm:h-11 sm:w-11 sm:rounded-xl`}
//           >
//             <Icon size={18} className="text-navy sm:hidden" />
//             <Icon size={22} className="hidden text-navy sm:block" />
//           </div>
//           <div className="min-w-0">
//             <h3 className="truncate font-display text-sm font-semibold text-white sm:text-lg">
//               {tile.title}
//             </h3>
//             <p className="hidden text-xs text-white/70 sm:block">{tile.text}</p>
//           </div>
//           <ArrowRight
//             size={18}
//             className="ml-auto hidden shrink-0 text-gold-light transition-transform group-hover:translate-x-1 sm:block"
//           />
//         </div>
//       </Link>
//     </motion.div>
//   );
// }

// export default function Hero() {
//   return (
//     <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light">
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute inset-0 -z-10">
//         <div
//           className="absolute inset-0 opacity-[0.07]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
//             backgroundSize: "56px 56px",
//           }}
//         />
//         <motion.div
//           animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.4, 0.25] }}
//           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/30 blur-3xl"
//         />
//         <motion.div
//           animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.35, 0.2] }}
//           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-navy-light blur-3xl"
//         />
//       </div>

//       <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-36 pt-32 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:pb-44 lg:pt-48">
//         {/* Left content */}
//         <motion.div variants={container} initial="hidden" animate="show">
//           <motion.div
//             variants={fadeUp}
//             className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light"
//           >
//             <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
//             Mohali&apos;s Trusted Workforce Partner
//           </motion.div>

//           <motion.h1
//             variants={fadeUp}
//             className="mt-6 font-display text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl"
//           >
//             Your Trusted Partner for
//             <RotatingWord />
//             <span className="block">Solutions</span>
//           </motion.h1>

//           <motion.p
//             variants={fadeUp}
//             className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
//           >
//             Velnorix Manpower provides skilled and unskilled workforce,
//             recruitment and placement services, and trained security personnel
//             for industries and businesses, in India and abroad.
//           </motion.p>

//           <motion.ul variants={fadeUp} className="mt-6 space-y-2.5">
//             {highlights.map((item) => (
//               <li
//                 key={item}
//                 className="flex items-center gap-2.5 text-sm text-white/80"
//               >
//                 <CheckCircle2 size={18} className="shrink-0 text-gold" />
//                 {item}
//               </li>
//             ))}
//           </motion.ul>

//           <motion.div
//             variants={fadeUp}
//             className="mt-9 flex flex-col gap-4 sm:flex-row"
//           >
//             <Link
//               to="/services"
//               className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
//             >
//               Explore Services
//               <ArrowRight
//                 size={18}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//             <Link
//               to="/contact"
//               className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-3.5 font-semibold text-white transition-all hover:border-gold hover:bg-white/5"
//             >
//               Get a Free Quote
//             </Link>
//           </motion.div>
//         </motion.div>

//         {/* Right: image collage */}
//         <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
//           {/* Decorative gold frames */}
//           <div className="pointer-events-none absolute -right-3 -top-4 hidden h-40 w-40 rounded-3xl border-2 border-gold/40 sm:block" />
//           <div className="pointer-events-none absolute -bottom-4 -left-3 hidden h-32 w-32 rounded-3xl border-2 border-gold/30 sm:block" />
//           <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-3xl" />

//           <div className="relative grid grid-cols-2 gap-3 sm:gap-5">
//             {/* Left column */}
//             <motion.div
//               animate={{ y: [0, -8, 0] }}
//               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//               className="flex flex-col gap-3 sm:gap-5"
//             >
//               {leftColumn.map((key, i) => (
//                 <ImageTile
//                   key={key}
//                   tile={tiles[key]}
//                   delay={0.5 + i * 0.2}
//                 />
//               ))}
//             </motion.div>

//             {/* Right column (offset down) */}
//             <motion.div
//               animate={{ y: [0, 8, 0] }}
//               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
//               className="mt-8 flex flex-col gap-3 sm:mt-12 sm:gap-5"
//             >
//               {rightColumn.map((key, i) => (
//                 <ImageTile
//                   key={key}
//                   tile={tiles[key]}
//                   delay={0.7 + i * 0.2}
//                 />
//               ))}
//             </motion.div>

//             {/* Floating badge */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 1.3, duration: 0.6 }}
//               className="absolute left-1/2 top-[46%] z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-2xl border border-gold/40 bg-navy/90 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-md sm:flex"
//             >
//               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-light">
//                 <BadgeCheck size={22} className="text-navy" />
//               </div>
//               <div className="leading-tight">
//                 <p className="text-sm font-semibold text-white">
//                   India &amp; Overseas
//                 </p>
//                 <p className="text-xs text-white/60">Placement Services</p>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator (desktop) */}
//       <motion.div
//         animate={{ y: [0, 8, 0] }}
//         transition={{ duration: 2, repeat: Infinity }}
//         className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 text-white/40 lg:block"
//       >
//         <ChevronDown size={28} />
//       </motion.div>

//       {/* Bottom wave into cream */}
//       <svg
//         className="absolute bottom-0 left-0 w-full fill-cream"
//         viewBox="0 0 1440 120"
//         preserveAspectRatio="none"
//         aria-hidden="true"
//       >
//         <path d="M0,64 C240,120 480,0 720,40 C960,80 1200,110 1440,50 L1440,120 L0,120 Z" />
//       </svg>
//       <div className="h-[60px] sm:h-[80px]" aria-hidden="true" />
//     </section>
//   );
// }


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Users, Briefcase, ShieldCheck, Leaf } from "lucide-react";

const SLIDE_DURATION = 6000; // ms

/*
  Images auto-load hoti hain: src/Asset/hero-*.{jpg,jpeg,png,webp}
  Agar image nahi mili to gradient placeholder dikhega (site break nahi hogi).
*/
const heroImages = import.meta.glob("../../Asset/hero-*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

const getImage = (name) => {
  const key = Object.keys(heroImages).find((k) => k.includes(`/${name}.`));
  return key ? heroImages[key] : null;
};

const slides = [
  {
    key: "manpower",
    file: "hero-manpower",
    icon: Users,
    label: "Manpower Supply",
    before: "Your Trusted Partner for",
    word: "Manpower",
    after: "Solutions",
    text: "Skilled, semi-skilled and unskilled workforce, contractual staff and managerial personnel for industries and businesses.",
    cta: "Explore Manpower Services",
    path: "/services",
    fallback: "from-navy-light via-navy to-navy-dark",
  },
  {
    key: "recruitment",
    file: "hero-recruitment",
    icon: Briefcase,
    label: "Recruitment & Placement",
    before: "Your Trusted Partner for",
    word: "Recruitment",
    after: "Solutions",
    text: "End-to-end recruitment and placement of professionals, executives and technical staff across India and abroad.",
    cta: "Explore Recruitment",
    path: "/recruitment",
    fallback: "from-navy via-navy-light to-navy-dark",
  },
  {
    key: "security",
    file: "hero-security",
    icon: ShieldCheck,
    label: "Security Services",
    before: "Your Trusted Partner for",
    word: "Security",
    after: "Solutions",
    text: "Trained security guards and personnel for industries, offices and establishments, backed by professional training.",
    cta: "Explore Security Services",
    path: "/security",
    fallback: "from-navy-dark via-navy to-navy-light",
  },
  {
    key: "dryfruits",
    file: "hero-dryfruits",
    icon: Leaf,
    label: "Valley Dry Fruits",
    before: "Premium Quality",
    word: "Valley Dry Fruits",
    after: "For Every Home",
    text: "Premium quality dry fruits from our Valley Dry Fruits brand. Add to cart and place your order easily on WhatsApp.",
    cta: "Shop Dry Fruits",
    path: "/shop",
    fallback: "from-olive via-navy to-navy-dark",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const Icon = slide.icon;

  // Auto-advance (timer restarts whenever index changes, even on manual click)
  useEffect(() => {
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      SLIDE_DURATION
    );
    return () => clearTimeout(id);
  }, [index]);

  // Preload all slide images so crossfade doesn't flicker
  useEffect(() => {
    slides.forEach((s) => {
      const src = getImage(s.file);
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, []);

  const bgSrc = getImage(slide.file);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-dark">
      {/* Background slideshow */}
      <AnimatePresence>
        <motion.div
          key={slide.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 -z-20"
        >
          {bgSrc ? (
            <motion.img
              src={bgSrc}
              alt={slide.label}
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{
                duration: SLIDE_DURATION / 1000 + 2,
                ease: "linear",
              }}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className={`h-full w-full bg-gradient-to-br ${slide.fallback}`} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Overlays for text readability */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/45 lg:via-navy-dark/70 lg:to-navy-dark/15" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark/70 via-transparent to-navy-dark/40" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-gold/30 blur-3xl"
      />

      {/* Content */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-44 pt-32 sm:px-6 lg:pb-52 lg:pt-44">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light backdrop-blur-sm"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            Mohali&apos;s Trusted Workforce Partner
          </motion.div>

          <div className="mt-6 min-h-[19rem] sm:min-h-[21rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <h1 className="font-display text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
                  {slide.before}
                  <span className="block bg-gradient-to-r from-gold-light via-gold to-gold-light bg-clip-text text-transparent">
                    {slide.word}
                  </span>
                  <span className="block">{slide.after}</span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  {slide.text}
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <Link
                    to={slide.path}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
                  >
                    {slide.cta}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:border-gold hover:bg-white/10"
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom bar: slide indicators + current label */}
      <div className="absolute inset-x-0 bottom-24 z-10 sm:bottom-28 lg:bottom-36">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 sm:px-6">
          <div>
            <p className="mb-3 font-display text-sm font-semibold tracking-widest text-white/70">
              <span className="text-lg text-gold-light">
                {String(index + 1).padStart(2, "0")}
              </span>{" "}
              / {String(slides.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2 sm:gap-3">
              {slides.map((s, i) => (
                <button
                  key={s.key}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}: ${s.label}`}
                  className={`relative h-1 overflow-hidden rounded-full bg-white/25 transition-all duration-300 ${
                    i === index ? "w-14 sm:w-20" : "w-7 sm:w-10 hover:bg-white/40"
                  }`}
                >
                  {i === index && (
                    <motion.span
                      key={`progress-${index}`}
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{
                        duration: SLIDE_DURATION / 1000,
                        ease: "linear",
                      }}
                      className="absolute inset-y-0 left-0 rounded-full bg-gold"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.key}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="hidden items-center gap-3 rounded-2xl border border-white/15 bg-navy/60 px-4 py-3 backdrop-blur-md sm:flex"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${
                  slide.key === "dryfruits"
                    ? "from-olive-light to-olive"
                    : "from-gold to-gold-light"
                }`}
              >
                <Icon size={20} className={slide.key === "dryfruits" ? "text-white" : "text-navy"} />
              </div>
              <div className="leading-tight">
                <p className="text-[11px] uppercase tracking-widest text-white/50">
                  Now showing
                </p>
                <p className="text-sm font-semibold text-white">{slide.label}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom wave into cream */}
      <svg
        className="absolute bottom-0 left-0 h-[60px] w-full fill-cream sm:h-[90px] lg:h-[120px]"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,64 C240,120 480,0 720,40 C960,80 1200,110 1440,50 L1440,120 L0,120 Z" />
      </svg>
    </section>
  );
}