import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  X,
  Briefcase,
  AlertCircle,
  RefreshCw,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import JobCard from "../components/jobs/JobCard";
import useFetch from "../hooks/useFetch";
import { getWhatsAppLink } from "../data/siteConfig";

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function JobSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="rounded-3xl border border-navy/5 bg-white p-7">
          <div className="h-6 w-24 animate-pulse rounded-full bg-cream-dark" />
          <div className="mt-5 h-7 w-3/4 animate-pulse rounded bg-cream-dark" />
          <div className="mt-6 h-32 animate-pulse rounded-2xl bg-cream" />
          <div className="mt-5 h-5 w-40 animate-pulse rounded bg-cream-dark" />
        </div>
      ))}
    </div>
  );
}

export default function Jobs() {
  const { data, status, reload } = useFetch("/jobs");
  const [country, setCountry] = useState("All");
  const [query, setQuery] = useState("");

  const jobs = data?.jobs || [];

  useEffect(() => {
    document.title = "Jobs Abroad & in India | Velnorix Manpower";
  }, []);

  const countries = useMemo(
    () => ["All", ...Array.from(new Set(jobs.map((j) => j.country))).sort()],
    [jobs]
  );

  // Agar selected country ab list mein nahi hai to "All"
  const activeCountry = countries.includes(country) ? country : "All";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (activeCountry !== "All" && j.country !== activeCountry) return false;
      if (!q) return true;
      return (
        j.title.toLowerCase().includes(q) ||
        j.country.toLowerCase().includes(q) ||
        j.employer?.toLowerCase().includes(q) ||
        j.positions.some((p) => p.title.toLowerCase().includes(q))
      );
    });
  }, [jobs, activeCountry, query]);

  const countFor = (c) =>
    c === "All" ? jobs.length : jobs.filter((j) => j.country === c).length;

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Current Job"
        highlight="Openings"
        text="Browse our latest openings in India and abroad, check positions and salary, and apply in minutes."
        image="jobs-hero"
        crumb="Jobs"
      />

      <section className="relative overflow-hidden bg-cream pb-20 pt-6 lg:pb-28">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          {/* Toolbar */}
          {status === "ready" && jobs.length > 0 && (
            <div className="rounded-3xl border border-navy/5 bg-white p-4 shadow-xl shadow-navy/5 sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
                  {countries.map((c) => {
                    const active = c === activeCountry;
                    return (
                      <button
                        key={c}
                        onClick={() => setCountry(c)}
                        className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                          active
                            ? "bg-navy text-white shadow-lg shadow-navy/20"
                            : "bg-cream text-navy hover:bg-gold/20"
                        }`}
                      >
                        {c}
                        <span
                          className={`ml-2 rounded-full px-2 py-0.5 text-[11px] ${
                            active ? "bg-gold text-navy" : "bg-navy/10 text-navy/70"
                          }`}
                        >
                          {countFor(c)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search job or position"
                    className="w-full rounded-full border border-navy/10 bg-cream py-2.5 pl-10 pr-9 text-sm outline-none transition-all placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30 lg:w-64"
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-navy"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* States */}
          {status === "loading" && (
            <div className="mt-8">
              <JobSkeleton />
            </div>
          )}

          {status === "error" && (
            <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-red-200 bg-white px-6 py-16 text-center">
              <AlertCircle size={48} className="text-red-300" />
              <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                Could not load jobs
              </h3>
              <p className="mt-2 text-sm text-charcoal/60">
                Please check your internet connection and try again.
              </p>
              <button
                onClick={reload}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                <RefreshCw size={16} /> Try Again
              </button>
            </div>
          )}

          {status === "ready" && jobs.length === 0 && (
            <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-white px-6 py-16 text-center">
              <Briefcase size={52} className="text-navy/25" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-navy">
                No openings right now
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/60">
                New jobs are added regularly. Send us your CV and we will contact
                you when a suitable opening comes up.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/recruitment"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                >
                  Submit Your CV <ArrowRight size={16} />
                </Link>
                <a
                  href={getWhatsAppLink("Hello Velnorix, I am looking for a job.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy/15 px-7 py-3 text-sm font-semibold text-navy transition-all hover:border-gold hover:text-gold-dark"
                >
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
              </div>
            </div>
          )}

          {status === "ready" && jobs.length > 0 && (
            <>
              <p className="mt-6 text-sm text-charcoal/60">
                Showing{" "}
                <span className="font-semibold text-navy">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "job" : "jobs"}
              </p>

              {filtered.length > 0 ? (
                <motion.div
                  key={`${activeCountry}-${query}`}
                  variants={gridVariants}
                  initial="hidden"
                  animate="show"
                  className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-8"
                >
                  {filtered.map((job) => (
                    <JobCard key={job._id} job={job} variants={cardVariants} />
                  ))}
                </motion.div>
              ) : (
                <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-navy/15 bg-white px-6 py-14 text-center">
                  <Briefcase size={44} className="text-navy/25" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                    No jobs found
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/60">
                    Try a different search or country.
                  </p>
                  <button
                    onClick={() => {
                      setQuery("");
                      setCountry("All");
                    }}
                    className="mt-5 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Send CV strip */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
          <SectionHeading
            light
            eyebrow="Didn't find your job?"
            title="Send Us Your"
            highlight="CV"
            text="Share your profile once and our recruitment team will contact you when a matching opening comes up."
          />
          <Link
            to="/recruitment"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-navy shadow-xl shadow-gold/25 transition-all hover:shadow-gold/50"
          >
            Submit Your Profile
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </>
  );
}