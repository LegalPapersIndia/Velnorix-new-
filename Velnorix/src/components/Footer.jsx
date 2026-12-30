import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, ArrowUp, Phone } from "lucide-react";
import {
  navLinks,
  siteConfig,
  socialLinks,
  getWhatsAppLink,
} from "../data/siteConfig";
import BrandLogo from "./common/BrandLogo";

const serviceLinks = [
  { label: "Manpower Supply", path: "/services" },
  { label: "Recruitment & Placement", path: "/recruitment" },
  { label: "Security Services", path: "/security" },
  { label: "Valley Dry Fruits", path: "/shop" },
];

/* Brand icons (custom SVG) */
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "h-[18px] w-[18px]",
  "aria-hidden": true,
};

const socialIcons = {
  instagram: (
    <svg {...svgProps}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  facebook: (
    <svg {...svgProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  twitter: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  ),
  linkedin: (
    <svg {...svgProps}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
};

function SocialLink({ item }) {
  const isPlaceholder = !item.url || item.url === "#";

  return (
    <a
      href={isPlaceholder ? "#" : item.url}
      target={isPlaceholder ? undefined : "_blank"}
      rel={isPlaceholder ? undefined : "noreferrer"}
      onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
      aria-label={item.label}
      title={item.label}
      className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gradient-to-br hover:from-gold hover:to-gold-light hover:text-navy hover:shadow-lg hover:shadow-gold/30"
    >
      {socialIcons[item.key]}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-dark text-white/70">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-10">
        {/* Brand */}
        <div>
          <BrandLogo />
          <p className="mt-5 text-sm leading-relaxed">
            Consultants, suppliers and providers of manpower, recruitment and
            placement services, and trained security personnel, in India and
            abroad.
          </p>

          {/* Social media */}
          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Follow Us
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => (
                <SocialLink key={item.key} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white">
            Quick Links
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white">
            Our Services
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  className="transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-lg font-semibold text-white">
            Contact Us
          </h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{siteConfig.address}</span>
            </li>
            <li>
              <a
                href="tel:+917719478948"
                className="flex items-start gap-3 transition-colors hover:text-gold-light"
              >
                <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
                <span>+91 77194 78948</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 transition-colors hover:text-gold-light"
              >
                <Mail size={18} className="mt-0.5 shrink-0 text-gold" />
                <span className="break-all">{siteConfig.email}</span>
              </a>
            </li>
            <li>
              <a
                href={getWhatsAppLink(
                  "Hello Velnorix, I need some information.",
                )}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-gold-light"
              >
                <MessageCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span>Chat on WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center text-xs sm:flex-row sm:px-6 sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <Link
            to="/privacy"
            className="transition-colors hover:text-gold-light"
          >
            Privacy Policy
          </Link>
          <p>
            Developed By{" "}
            <a
              href="https://www.legalpapersindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold-light"
            >
              Legal Papers India
            </a>
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 transition-all hover:border-gold hover:text-gold-light"
          >
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}