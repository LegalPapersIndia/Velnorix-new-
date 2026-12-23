// import { useEffect, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   Menu,
//   X,
//   ShoppingBag,
//   Mail,
//   MapPin,
//   MessageCircle,
//   ArrowRight,
// } from "lucide-react";
// import { navLinks, siteConfig, getWhatsAppLink } from "../data/siteConfig";
// import { useCart } from "../context/CartContext";

// function Logo({ onClick }) {
//   return (
//     <Link to="/" onClick={onClick} className="flex items-center gap-3 group">
//       <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-gold-light to-gold-dark shadow-lg shadow-gold/30 transition-transform duration-300 group-hover:rotate-6">
//         <span className="font-display text-2xl font-bold text-navy">V</span>
//       </div>
//       <div className="leading-tight">
//         <p className="font-display text-xl font-bold tracking-wide text-white">
//           VELNORIX
//         </p>
//         <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-gold-light">
//           Manpower Pvt Ltd
//         </p>
//       </div>
//     </Link>
//   );
// }

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);
//   const { totalItems, openCart } = useCart();
//   const location = useLocation();

//   // Scroll state
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Close drawer on route change
//   useEffect(() => {
//     setOpen(false);
//   }, [location.pathname]);

//   // Lock body scroll when drawer is open
//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <header className="fixed inset-x-0 top-0 z-50">
//       {/* Top contact bar (desktop only) */}
//       <div
//         className={`hidden overflow-hidden bg-navy-dark text-xs text-white/80 transition-all duration-300 lg:block ${
//           scrolled ? "h-0 opacity-0" : "h-10 opacity-100"
//         }`}
//       >
//         <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">
//           <div className="flex items-center gap-6">
//             <a
//               href={`mailto:${siteConfig.email}`}
//               className="flex items-center gap-2 transition-colors hover:text-gold-light"
//             >
//               <Mail size={14} className="text-gold" />
//               {siteConfig.email}
//             </a>
//             <span className="flex items-center gap-2">
//               <MapPin size={14} className="text-gold" />
//               {siteConfig.city}
//             </span>
//           </div>
//           <a
//             href={getWhatsAppLink("Hello Velnorix, I need some information.")}
//             target="_blank"
//             rel="noreferrer"
//             className="flex items-center gap-2 transition-colors hover:text-gold-light"
//           >
//             <MessageCircle size={14} className="text-gold" />
//             Chat on WhatsApp
//           </a>
//         </div>
//       </div>

//       {/* Main bar */}
//       <motion.div
//         initial={{ y: -80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className={`transition-all duration-300 ${
//           scrolled || open
//             ? "bg-navy/95 shadow-xl shadow-black/20 backdrop-blur-lg"
//             : "bg-transparent"
//         }`}
//       >
//         <div
//           className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-6 ${
//             scrolled ? "h-16" : "h-20"
//           }`}
//         >
//           <Logo />

//           {/* Desktop nav */}
//           <nav className="hidden items-center gap-1 xl:flex">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.path}
//                 to={link.path}
//                 end={link.path === "/"}
//                 className="relative px-3 py-2 text-sm font-medium"
//               >
//                 {({ isActive }) => (
//                   <>
//                     <span
//                       className={`relative z-10 transition-colors duration-200 ${
//                         isActive
//                           ? "text-gold-light"
//                           : "text-white/85 hover:text-white"
//                       }`}
//                     >
//                       {link.label}
//                     </span>
//                     {isActive && (
//                       <motion.span
//                         layoutId="nav-underline"
//                         className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold"
//                         transition={{ type: "spring", stiffness: 400, damping: 32 }}
//                       />
//                     )}
//                   </>
//                 )}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Right actions */}
//           <div className="flex items-center gap-3">
//             <button
//               type="button"
//               onClick={openCart}
//               aria-label="Open cart"
//               className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-gold hover:text-gold-light"
//             >
//               <ShoppingBag size={18} />
//               <AnimatePresence>
//                 {totalItems > 0 && (
//                   <motion.span
//                     key={totalItems}
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     exit={{ scale: 0 }}
//                     className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy"
//                   >
//                     {totalItems}
//                   </motion.span>
//                 )}
//               </AnimatePresence>
//             </button>

//             <Link
//               to="/contact"
//               className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-2.5 text-sm font-semibold text-navy shadow-lg shadow-gold/25 transition-all hover:shadow-gold/50 xl:flex"
//             >
//               Get a Quote
//               <ArrowRight
//                 size={16}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>

//             <button
//               onClick={() => setOpen(true)}
//               aria-label="Open menu"
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold xl:hidden"
//             >
//               <Menu size={20} />
//             </button>
//           </div>
//         </div>
//       </motion.div>

//       {/* Mobile drawer */}
//       <AnimatePresence>
//         {open && (
//           <>
//             <motion.div
//               key="backdrop"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setOpen(false)}
//               className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm xl:hidden"
//             />

//             <motion.aside
//               key="drawer"
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
//               className="fixed right-0 top-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col bg-gradient-to-b from-navy to-navy-dark p-6 shadow-2xl xl:hidden"
//             >
//               <div className="flex items-center justify-between">
//                 <Logo onClick={() => setOpen(false)} />
//                 <button
//                   onClick={() => setOpen(false)}
//                   aria-label="Close menu"
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>

//               <nav className="mt-10 flex flex-1 flex-col gap-1 overflow-y-auto">
//                 {navLinks.map((link, i) => (
//                   <motion.div
//                     key={link.path}
//                     initial={{ opacity: 0, x: 30 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.1 + i * 0.05 }}
//                   >
//                     <NavLink
//                       to={link.path}
//                       end={link.path === "/"}
//                       className={({ isActive }) =>
//                         `flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors ${
//                           isActive
//                             ? "bg-white/10 text-gold-light"
//                             : "text-white/85 hover:bg-white/5"
//                         }`
//                       }
//                     >
//                       {link.label}
//                       <ArrowRight size={16} className="opacity-50" />
//                     </NavLink>
//                   </motion.div>
//                 ))}
//               </nav>

//               <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
//                 <Link
//                   to="/contact"
//                   className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3 font-semibold text-navy"
//                 >
//                   Get a Quote <ArrowRight size={16} />
//                 </Link>
//                 <a
//                   href={getWhatsAppLink("Hello Velnorix, I need some information.")}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white"
//                 >
//                   <MessageCircle size={18} className="text-gold" />
//                   Chat on WhatsApp
//                 </a>
//               </div>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }




import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ShoppingBag,
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { navLinks, siteConfig, getWhatsAppLink } from "../data/siteConfig";
import { useCart } from "../context/CartContext";
import BrandLogo from "./common/BrandLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const location = useLocation();

  // Scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top contact bar (desktop only) */}
      <div
        className={`hidden overflow-hidden bg-navy-dark text-xs text-white/80 transition-all duration-300 lg:block ${
          scrolled ? "h-0 opacity-0" : "h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <Mail size={14} className="text-gold" />
              {siteConfig.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-gold" />
              {siteConfig.city}
            </span>
          </div>
          <a
            href={getWhatsAppLink("Hello Velnorix, I need some information.")}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-gold-light"
          >
            <MessageCircle size={14} className="text-gold" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Main bar */}
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`transition-all duration-300 ${
          scrolled || open
            ? "bg-navy/95 shadow-xl shadow-black/20 backdrop-blur-lg"
            : "bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-6 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <BrandLogo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className="relative px-3 py-2 text-sm font-medium"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`relative z-10 transition-colors duration-200 ${
                        isActive
                          ? "text-gold-light"
                          : "text-white/85 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-gold hover:text-gold-light"
            >
              <ShoppingBag size={18} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-navy"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Link
              to="/contact"
              className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-2.5 text-sm font-semibold text-navy shadow-lg shadow-gold/25 transition-all hover:shadow-gold/50 xl:flex"
            >
              Get a Quote
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold xl:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm xl:hidden"
            />

            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="fixed right-0 top-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col bg-gradient-to-b from-navy to-navy-dark p-6 shadow-2xl xl:hidden"
            >
              <div className="flex items-center justify-between">
                <BrandLogo onClick={() => setOpen(false)} />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="mt-10 flex flex-1 flex-col gap-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors ${
                          isActive
                            ? "bg-white/10 text-gold-light"
                            : "text-white/85 hover:bg-white/5"
                        }`
                      }
                    >
                      {link.label}
                      <ArrowRight size={16} className="opacity-50" />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3 font-semibold text-navy"
                >
                  Get a Quote <ArrowRight size={16} />
                </Link>
                <a
                  href={getWhatsAppLink("Hello Velnorix, I need some information.")}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white"
                >
                  <MessageCircle size={18} className="text-gold" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}