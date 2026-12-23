import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  CalendarClock,
  MessageCircle,
  Mail,
  Phone,
  Share2,
  Ban,
  ShieldCheck,
  X,
  FileText,
} from "lucide-react";
import ApplicationForm from "../forms/ApplicationForm";
import {
  totalVacancies,
  formatDate,
  getJobContact,
  whatsappLinkFor,
} from "../../utils/jobs";

function ApplyModal({ job, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        role="dialog"
        aria-label={`Apply for ${job.title}`}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 bg-gradient-to-r from-navy to-navy-light px-6 py-5">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">
              Apply online
            </p>
            <h3 className="mt-1 font-display text-lg font-bold leading-snug text-white sm:text-xl">
              {job.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-gold"
          >
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto p-6 sm:p-8">
          <ApplicationForm job={job} />
        </div>
      </motion.div>
    </div>
  );
}

export default function JobApplyCard({ job }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const contact = getJobContact(job);
  const closed = job.isClosed;

  const link = typeof window !== "undefined" ? window.location.href : "";

  const message = [
    `Hello Velnorix, I want to apply for: ${job.title}${
      job.employer ? ` (${job.employer})` : ""
    } - ${job.country}.`,
    selected ? `Position: ${selected}` : null,
    `Job link: ${link}`,
    "",
    "Please find my details / CV.",
  ]
    .filter((l) => l !== null)
    .join("\n");

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Application - ${selected || job.title}`
  )}&body=${encodeURIComponent(message)}`;

  const shareLink = `https://wa.me/?text=${encodeURIComponent(
    `${job.title} (${job.country})\n${link}`
  )}`;

  return (
    <>
      <div className="overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-2xl shadow-navy/10">
        <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-5">
          <h3 className="font-display text-xl font-bold text-white">Apply for this job</h3>
          {job.applyNote && <p className="mt-1 text-sm text-white/70">{job.applyNote}</p>}
        </div>

        <div className="space-y-5 p-6">
          {closed ? (
            <div className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-700">
              <Ban size={20} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold">Applications are closed</p>
                <p className="mt-1 text-red-600/80">
                  This job is no longer accepting applications.{" "}
                  <Link to="/jobs" className="font-semibold underline">
                    See other openings
                  </Link>
                </p>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => setOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-6 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
              >
                <FileText size={18} />
                Apply Online
              </button>

              <div className="flex items-center gap-3 text-xs text-charcoal/40">
                <span className="h-px flex-1 bg-navy/10" />
                or contact us directly
                <span className="h-px flex-1 bg-navy/10" />
              </div>

              {job.positions.length > 1 && (
                <select
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                  aria-label="Position for WhatsApp / email"
                  className="w-full rounded-xl border border-navy/10 bg-cream px-4 py-3 text-sm outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option value="">Position (for WhatsApp / email)</option>
                  {job.positions.map((p) => (
                    <option key={p.title} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              )}

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={whatsappLinkFor(contact.whatsapp, message)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
                >
                  <MessageCircle size={17} />
                  WhatsApp
                </a>
                <a
                  href={mailto}
                  className="flex items-center justify-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-navy-light"
                >
                  <Mail size={16} />
                  Email
                </a>
              </div>

              <a
                href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-navy/15 px-6 py-3 text-sm font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
              >
                <Phone size={16} />
                Call {contact.phone}
              </a>
            </>
          )}

          <div className="grid gap-3 border-t border-navy/10 pt-5 text-sm">
            {totalVacancies(job) > 0 && (
              <p className="flex items-center gap-2.5 text-charcoal/75">
                <Users size={16} className="text-gold-dark" />
                {totalVacancies(job)} vacanc{totalVacancies(job) > 1 ? "ies" : "y"}
              </p>
            )}
            {job.lastDate && (
              <p className="flex items-center gap-2.5 text-charcoal/75">
                <CalendarClock size={16} className="text-gold-dark" />
                Apply before {formatDate(job.lastDate)}
              </p>
            )}
            <a
              href={shareLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 font-medium text-navy transition-colors hover:text-gold-dark"
            >
              <Share2 size={16} className="text-gold-dark" />
              Share this job on WhatsApp
            </a>
          </div>

          <p className="flex items-start gap-2 rounded-xl bg-gold/10 px-3 py-2.5 text-xs leading-relaxed text-charcoal/70">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-gold-dark" />
            Apply only through the contact details shown on this page.
          </p>
        </div>
      </div>

      {open && <ApplyModal job={job} onClose={() => setOpen(false)} />}
    </>
  );
}