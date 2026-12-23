import { siteConfig } from "../data/siteConfig";

const num = (v) => Number(v).toLocaleString("en-IN");
const has = (v) => v !== undefined && v !== null;

export const formatSalary = (position, currency = "") => {
  const { salaryMin: min, salaryMax: max } = position;
  const cur = currency ? `${currency} ` : "";

  if (has(min) && has(max)) {
    return min === max ? `${cur}${num(min)}` : `${cur}${num(min)} – ${num(max)}`;
  }
  if (has(min)) return `${cur}${num(min)}+`;
  if (has(max)) return `Up to ${cur}${num(max)}`;
  return "Discuss with us";
};

export const totalVacancies = (job) =>
  (job.positions || []).reduce((sum, p) => sum + (p.vacancies || 0), 0);

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// Job ka apna phone ho to wahi, warna site ka default
export const getJobContact = (job) => ({
  phone: job.contactPhone || siteConfig.phone,
  email: job.contactEmail || siteConfig.email,
  whatsapp: job.contactPhone
    ? (() => {
        const digits = job.contactPhone.replace(/\D/g, "");
        return digits.length === 10 ? `91${digits}` : digits;
      })()
    : siteConfig.whatsappNumber,
});

export const whatsappLinkFor = (number, message = "") =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;