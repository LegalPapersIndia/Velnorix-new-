import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Flame,
  Users,
  CalendarClock,
  CheckCircle2,
  FileText,
  Gift,
  ArrowLeft,
  MessageCircle,
  Mail,
  Phone,
  Share2,
  Ban,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Building2,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import useFetch from "../hooks/useFetch";
import JobApplyCard from "../components/jobs/JobApplyCard";
import {
  formatSalary,
  totalVacancies,
  formatDate,
  getJobContact,
  whatsappLinkFor,
} from "../utils/jobs";

function Card({ icon: Icon, title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="rounded-3xl border border-navy/5 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="flex items-center gap-3 font-display text-xl font-bold text-navy sm:text-2xl">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy">
          <Icon size={20} className="text-gold-light" />
        </span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </motion.section>
  );
}

function ApplyCard({ job }) {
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
    <div className="overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-2xl shadow-navy/10">
      <div className="bg-gradient-to-r from-navy to-navy-light px-6 py-5">
        <h3 className="font-display text-xl font-bold text-white">Apply for this job</h3>
        {job.applyNote && (
          <p className="mt-1 text-sm text-white/70">{job.applyNote}</p>
        )}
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
            {job.positions.length > 1 && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/70">
                  Applying for
                </label>
                <select
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                  className="w-full rounded-xl border border-navy/10 bg-cream px-4 py-3 text-sm outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/30"
                >
                  <option value="">Select position (optional)</option>
                  {job.positions.map((p) => (
                    <option key={p.title} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <a
              href={whatsappLinkFor(contact.whatsapp, message)}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all hover:bg-[#1fb857]"
            >
              <MessageCircle size={20} />
              Apply on WhatsApp
            </a>

            <a
              href={mailto}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 font-semibold text-white shadow-lg shadow-navy/20 transition-all hover:bg-navy-light"
            >
              <Mail size={18} />
              Apply via Email
            </a>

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
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6" aria-hidden="true">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="h-64 animate-pulse rounded-3xl bg-white" />
          <div className="h-40 animate-pulse rounded-3xl bg-white" />
        </div>
        <div className="h-80 animate-pulse rounded-3xl bg-white" />
      </div>
    </div>
  );
}

export default function JobDetail() {
  const { slug } = useParams();
  const { data, status, error, reload } = useFetch(`/jobs/${slug}`);
  const job = data?.job;

  useEffect(() => {
    if (job) document.title = `${job.title} | Velnorix Manpower`;
    return () => {
      document.title = "Velnorix Manpower Pvt Ltd | Manpower, Recruitment & Security Services";
    };
  }, [job]);

  const notFound = status === "error" && error === "Job not found";

  return (
    <>
      <PageHero
        eyebrow={job ? job.country : "Job Details"}
        title={
          job ? job.title : notFound ? "Job Not Found" : status === "error" ? "Something Went Wrong" : "Loading Job..."
        }
        text={
          job?.employer
            ? `Hiring for ${job.employer}`
            : notFound
            ? "This job may have been closed or removed."
            : undefined
        }
        crumb="Jobs"
      />

      <section className="relative overflow-hidden bg-cream pb-20 pt-4 lg:pb-28">
        <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        {status === "loading" && <DetailSkeleton />}

        {status === "error" && (
          <div className="mx-auto max-w-xl px-5 pt-10 text-center sm:px-6">
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-white px-6 py-14">
              <AlertCircle size={48} className="text-navy/25" />
              <h2 className="mt-4 font-display text-xl font-semibold text-navy">
                {notFound ? "We could not find this job" : "Could not load this job"}
              </h2>
              <p className="mt-2 text-sm text-charcoal/60">
                {notFound
                  ? "It may have been closed or removed. Check our other openings."
                  : "Please check your internet connection and try again."}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {!notFound && (
                  <button
                    onClick={reload}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                  >
                    <RefreshCw size={16} /> Try Again
                  </button>
                )}
                <Link
                  to="/jobs"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy/15 px-7 py-3 text-sm font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
                >
                  <ArrowLeft size={16} /> All Jobs
                </Link>
              </div>
            </div>
          </div>
        )}

        {status === "ready" && job && (
          <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
            <Link
              to="/jobs"
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold-dark"
            >
              <ArrowLeft size={16} /> Back to all jobs
            </Link>

            <div className="grid items-start gap-8 lg:grid-cols-3">
              {/* Main column */}
              <div className="space-y-6 lg:col-span-2">
                {/* Overview */}
                <div className="rounded-3xl border border-navy/5 bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
                      <MapPin size={13} className="text-gold-light" />
                      {job.country}
                    </span>
                    {job.isUrgent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                        <Flame size={13} /> Urgent
                      </span>
                    )}
                    {job.isClosed && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                        <Ban size={13} /> Closed
                      </span>
                    )}
                    {job.employer && (
                      <span className="inline-flex items-center gap-1.5 text-sm text-charcoal/60">
                        <Building2 size={14} className="text-gold-dark" />
                        {job.employer}
                      </span>
                    )}
                  </div>

                  {job.highlights?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-gold/15 px-3 py-1.5 text-xs font-semibold text-gold-dark"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}

                  {job.description && (
                    <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-charcoal/75">
                      {job.description}
                    </p>
                  )}
                </div>

                {/* Positions */}
                <Card icon={Users} title="Positions & Salary">
                  <div className="overflow-hidden rounded-2xl border border-navy/10">
                    <div className="hidden grid-cols-[1fr_auto_auto] gap-6 bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white/80 sm:grid">
                      <span>Position</span>
                      <span className="w-24 text-center">Vacancies</span>
                      <span className="w-40 text-right">Salary</span>
                    </div>
                    <ul className="divide-y divide-navy/5">
                      {job.positions.map((p) => (
                        <li
                          key={p.title}
                          className="grid grid-cols-2 items-center gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[1fr_auto_auto] sm:gap-6"
                        >
                          <div className="col-span-2 sm:col-span-1">
                            <p className="font-semibold text-navy">{p.title}</p>
                            {p.note && (
                              <p className="mt-0.5 text-xs text-charcoal/55">{p.note}</p>
                            )}
                          </div>
                          <p className="text-sm text-charcoal/60 sm:w-24 sm:text-center">
                            <span className="sm:hidden">Vacancies: </span>
                            {p.vacancies ?? "—"}
                          </p>
                          <p className="text-right font-bold text-gold-dark sm:w-40">
                            {formatSalary(p, job.currency)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>

                {/* Benefits */}
                {job.benefits?.length > 0 && (
                  <Card icon={Gift} title="Key Benefits">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {job.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 rounded-xl bg-cream px-4 py-3 text-sm font-medium text-navy"
                        >
                          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}

                {/* Documents */}
                {job.requiredDocuments?.length > 0 && (
                  <Card icon={FileText} title="Required Documents">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {job.requiredDocuments.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-3 rounded-xl border border-navy/10 px-4 py-3 text-sm text-charcoal/80"
                        >
                          <FileText size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs text-charcoal/50">
                      Please keep these ready when you apply.
                    </p>
                  </Card>
                )}

                {/* Poster */}
                {job.poster?.url && (
                  <Card icon={ExternalLink} title="Job Poster">
                    <a
                      href={job.poster.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative mx-auto block max-w-sm overflow-hidden rounded-2xl border border-navy/10 shadow-lg"
                    >
                      <img
                        src={job.poster.url.replace("/upload/", "/upload/f_auto,q_auto,w_800/")}
                        alt={`${job.title} poster`}
                        loading="lazy"
                        className="w-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/80 to-transparent px-4 pb-3 pt-8 text-center text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                        Tap to open full size
                      </span>
                    </a>
                  </Card>
                )}
              </div>

              {/* Sidebar */}
              <aside className="lg:sticky lg:top-28">
                                <JobApplyCard job={job} />
              </aside>
            </div>
          </div>
        )}
      </section>
    </>
  );
}