import mongoose from "mongoose";
import Job from "../models/Job.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.utils.js";
import { makeUniqueSlug } from "../utils/slug.js";

const FOLDER = "velnorix/jobs";
const STATUSES = ["open", "closed", "draft"];

// ---------- helpers ----------
const toBool = (v) => v === true || v === "true";
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Aaj ki date (UTC) ki shuruaat
const todayUTC = () => new Date(new Date().toISOString().slice(0, 10));

const publicFilter = () => ({
  status: "open",
  $or: [{ lastDate: null }, { lastDate: { $gte: todayUTC() } }],
});

const isExpired = (job) => !!job.lastDate && job.lastDate < todayUTC();

// JSON string ya already-parsed value dono chalega
const parseJson = (value, fallback) => {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

const cleanList = (value, max = 20) => {
  const arr = parseJson(value, []);
  if (!Array.isArray(arr)) return [];
  return arr
    .map((i) => String(i ?? "").trim().slice(0, 150))
    .filter(Boolean)
    .slice(0, max);
};

const toNumber = (v) => {
  if (v === undefined || v === null || v === "") return { value: undefined };
  const n = Number(v);
  if (Number.isNaN(n) || n < 0) return { error: true };
  return { value: n };
};

const cleanPositions = (value) => {
  const arr = parseJson(value, []);
  if (!Array.isArray(arr)) return { error: "Positions are invalid" };

  const positions = [];
  for (const p of arr.slice(0, 30)) {
    const title = String(p?.title ?? "").trim();
    if (!title) continue;

    const vac = toNumber(p.vacancies);
    const min = toNumber(p.salaryMin);
    const max = toNumber(p.salaryMax);

    if (vac.error || min.error || max.error) {
      return { error: `Invalid number in position "${title}"` };
    }
    if (min.value !== undefined && max.value !== undefined && min.value > max.value) {
      return { error: `Minimum salary is more than maximum for "${title}"` };
    }

    positions.push({
      title: title.slice(0, 100),
      vacancies: vac.value,
      salaryMin: min.value,
      salaryMax: max.value,
      note: String(p?.note ?? "").trim().slice(0, 150),
    });
  }

  if (positions.length === 0) return { error: "Add at least one position" };
  return { positions };
};

// undefined = field nahi aaya, null = date hata di, false = galat date
const parseDate = (v) => {
  if (v === undefined) return undefined;
  if (v === null || v === "" || v === "null") return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? false : d;
};

const bad = (res, message) => res.status(400).json({ success: false, message });
const notFound = (res) =>
  res.status(404).json({ success: false, message: "Job not found" });

const uploadPoster = async (file) => {
  const result = await uploadToCloudinary(file.buffer, FOLDER);
  return { url: result.secure_url, publicId: result.public_id };
};

// ---------- PUBLIC ----------

// GET /api/jobs?country=Jordan&search=driver&urgent=true
export const getJobs = async (req, res) => {
  try {
    const { country, search, urgent } = req.query;
    const filter = publicFilter();

    if (country && country !== "All") {
      filter.country = { $regex: `^${escapeRegex(country)}$`, $options: "i" };
    }
    if (urgent === "true") filter.isUrgent = true;
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$and = [
        { $or: [{ title: rx }, { country: rx }, { employer: rx }, { "positions.title": rx }] },
      ];
    }

    const jobs = await Job.find(filter).sort({ isUrgent: -1, createdAt: -1 });
    res.status(200).json({ success: true, count: jobs.length, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/jobs/:slug  (open aur closed dikhte hain, draft nahi)
export const getJobBySlug = async (req, res) => {
  try {
    const job = await Job.findOne({
      slug: req.params.slug,
      status: { $in: ["open", "closed"] },
    });
    if (!job) return notFound(res);

    const isClosed = job.status === "closed" || isExpired(job);
    res.status(200).json({ success: true, job: { ...job.toObject(), isClosed } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------- ADMIN ----------

// GET /api/jobs/admin/all
export const getAllJobsAdmin = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1, _id: -1 });
    res.status(200).json({ success: true, count: jobs.length, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/jobs  (JSON ya multipart; poster image optional, field name: "poster")
export const createJob = async (req, res) => {
  let poster = null;
  try {
    const { title, country, employer, description, currency, contactPhone, contactEmail, applyNote } = req.body;

    if (!title?.trim() || !country?.trim()) {
      return bad(res, "Job title and country are required");
    }

    const parsed = cleanPositions(req.body.positions);
    if (parsed.error) return bad(res, parsed.error);

    if (contactEmail && !/^\S+@\S+\.\S+$/.test(contactEmail)) {
      return bad(res, "Please enter a valid contact email");
    }

    const lastDate = parseDate(req.body.lastDate);
    if (lastDate === false) return bad(res, "Please enter a valid last date");

    const status = req.body.status || "open";
    if (!STATUSES.includes(status)) return bad(res, "Invalid status");

    const slug = await makeUniqueSlug(Job, title, null, "job");
    if (req.file) poster = await uploadPoster(req.file);

    const job = await Job.create({
      title,
      slug,
      country,
      employer: employer || "",
      description: description || "",
      currency: currency?.trim() || "INR",
      positions: parsed.positions,
      highlights: cleanList(req.body.highlights, 8),
      benefits: cleanList(req.body.benefits, 20),
      requiredDocuments: cleanList(req.body.requiredDocuments, 20),
      contactPhone: contactPhone || "",
      contactEmail: contactEmail || "",
      applyNote: applyNote || "",
      poster,
      isUrgent: toBool(req.body.isUrgent),
      lastDate: lastDate ?? null,
      status,
    });

    res.status(201).json({ success: true, message: "Job created", job });
  } catch (error) {
    if (poster) await deleteFromCloudinary(poster.publicId).catch(() => {});
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/jobs/:id   (+ optional poster file, removePoster=true)
export const updateJob = async (req, res) => {
  let newPoster = null;
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const job = await Job.findById(req.params.id);
    if (!job) return notFound(res);

    const b = req.body;

    if (b.title !== undefined) {
      if (!b.title.trim()) return bad(res, "Job title cannot be empty");
      job.title = b.title;
    }
    if (b.country !== undefined) {
      if (!b.country.trim()) return bad(res, "Country cannot be empty");
      job.country = b.country;
    }
    if (b.employer !== undefined) job.employer = b.employer;
    if (b.description !== undefined) job.description = b.description;
    if (b.currency !== undefined) job.currency = b.currency.trim() || "INR";
    if (b.contactPhone !== undefined) job.contactPhone = b.contactPhone;
    if (b.applyNote !== undefined) job.applyNote = b.applyNote;

    if (b.contactEmail !== undefined) {
      if (b.contactEmail && !/^\S+@\S+\.\S+$/.test(b.contactEmail)) {
        return bad(res, "Please enter a valid contact email");
      }
      job.contactEmail = b.contactEmail;
    }

    if (b.positions !== undefined) {
      const parsed = cleanPositions(b.positions);
      if (parsed.error) return bad(res, parsed.error);
      job.positions = parsed.positions;
    }

    if (b.highlights !== undefined) job.highlights = cleanList(b.highlights, 8);
    if (b.benefits !== undefined) job.benefits = cleanList(b.benefits, 20);
    if (b.requiredDocuments !== undefined) job.requiredDocuments = cleanList(b.requiredDocuments, 20);

    if (b.lastDate !== undefined) {
      const lastDate = parseDate(b.lastDate);
      if (lastDate === false) return bad(res, "Please enter a valid last date");
      job.lastDate = lastDate;
    }

    if (b.status !== undefined) {
      if (!STATUSES.includes(b.status)) return bad(res, "Invalid status");
      job.status = b.status;
    }
    if (b.isUrgent !== undefined) job.isUrgent = toBool(b.isUrgent);

    // ---- poster ----
    const oldPoster = job.poster;
    let posterToDelete = null;

    if (req.file) {
      newPoster = await uploadPoster(req.file);
      job.poster = newPoster;
      posterToDelete = oldPoster;
    } else if (toBool(b.removePoster) && oldPoster) {
      job.poster = null;
      posterToDelete = oldPoster;
    }

    await job.save();

    if (posterToDelete) {
      await deleteFromCloudinary(posterToDelete.publicId).catch(() => {});
    }

    res.status(200).json({ success: true, message: "Job updated", job });
  } catch (error) {
    if (newPoster) await deleteFromCloudinary(newPoster.publicId).catch(() => {});
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/jobs/:id/status   { status?, isUrgent? }
export const updateJobStatus = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const job = await Job.findById(req.params.id);
    if (!job) return notFound(res);

    if (req.body.status !== undefined) {
      if (!STATUSES.includes(req.body.status)) return bad(res, "Invalid status");
      job.status = req.body.status;
    }
    if (req.body.isUrgent !== undefined) job.isUrgent = toBool(req.body.isUrgent);

    await job.save();
    res.status(200).json({ success: true, message: "Job updated", job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/jobs/:id
export const deleteJob = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const job = await Job.findById(req.params.id);
    if (!job) return notFound(res);

    if (job.poster?.publicId) {
      await deleteFromCloudinary(job.poster.publicId).catch(() => {});
    }
    await job.deleteOne();

    res.status(200).json({ success: true, message: "Job deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};