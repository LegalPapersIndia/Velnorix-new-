export const str = (value, max = 200) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export const toBool = (v) => v === true || v === "true";

export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);

export const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Valid phone ho to "+91XXXXXXXXXX" (ya +country number), warna null
export const cleanPhone = (value) => {
  const raw = str(value, 25);
  const digits = raw.replace(/\D/g, "");
  if (/^91[6-9]\d{9}$/.test(digits)) return `+${digits}`;
  if (/^[6-9]\d{9}$/.test(digits)) return `+91${digits}`;
  if (raw.startsWith("+") && digits.length >= 8 && digits.length <= 15) {
    return `+${digits}`;
  }
  return null;
};

export const todayUTC = () => new Date(new Date().toISOString().slice(0, 10));

export const isJobOpen = (job) =>
  !!job && job.status === "open" && !(job.lastDate && job.lastDate < todayUTC());

export const getPaging = (query, defaultLimit = 20) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || defaultLimit, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
};