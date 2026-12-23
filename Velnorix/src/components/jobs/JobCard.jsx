import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Flame,
  Users,
  CalendarClock,
  ArrowRight,
  Building2,
} from "lucide-react";
import { formatSalary, totalVacancies, formatDate } from "../../utils/jobs";

export default function JobCard({ job, variants }) {
  const shown = job.positions.slice(0, 3);
  const more = job.positions.length - shown.length;
  const vacancies = totalVacancies(job);

  return (
    <motion.div variants={variants} className="h-full">
      <Link
        to={`/jobs/${job.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/5 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:shadow-2xl hover:shadow-navy/15 sm:p-7"
      >
        {/* Top row */}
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
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-gold-dark sm:text-2xl">
          {job.title}
        </h3>

        {job.employer && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-charcoal/60">
            <Building2 size={14} className="text-gold-dark" />
            {job.employer}
          </p>
        )}

        {job.highlights?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {job.highlights.slice(0, 3).map((h) => (
              <span
                key={h}
                className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-dark"
              >
                {h}
              </span>
            ))}
          </div>
        )}

        {/* Positions preview */}
        <ul className="mt-5 divide-y divide-navy/5 rounded-2xl bg-cream px-4">
          {shown.map((p) => (
            <li
              key={p.title}
              className="flex items-center justify-between gap-3 py-3 text-sm"
            >
              <span className="min-w-0 truncate font-medium text-navy">{p.title}</span>
              <span className="shrink-0 font-semibold text-gold-dark">
                {formatSalary(p, job.currency)}
              </span>
            </li>
          ))}
          {more > 0 && (
            <li className="py-3 text-xs font-medium text-charcoal/50">
              + {more} more position{more > 1 ? "s" : ""}
            </li>
          )}
        </ul>

        {/* Footer */}
        <div className="mt-5 flex flex-1 flex-col justify-end gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-charcoal/60">
            {vacancies > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Users size={14} className="text-gold-dark" />
                {vacancies} vacanc{vacancies > 1 ? "ies" : "y"}
              </span>
            )}
            {job.lastDate && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock size={14} className="text-gold-dark" />
                Apply before {formatDate(job.lastDate)}
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">
            View details &amp; apply
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1.5"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}