import crypto from "crypto";
import path from "path";
import { Readable } from "stream";
import mongoose from "mongoose";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import {
  uploadPrivateFile,
  deletePrivateFile,
  signedPrivateUrl,
} from "../utils/cloudinary.utils.js";
import {
  str,
  toBool,
  isEmail,
  cleanPhone,
  escapeRegex,
  isJobOpen,
  getPaging,
} from "../utils/validators.js";

const STATUSES = ["new", "contacted", "shortlisted", "rejected"];

const CV_EXT = {
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
};

const bad = (res, message) => res.status(400).json({ success: false, message });
const notFound = (res) =>
  res.status(404).json({ success: false, message: "Application not found" });

// Sirf extension / mimetype pe bharosa nahi, file ke shuruaati bytes bhi check karo
const hasValidCvSignature = (file) => {
  const b = file.buffer;
  if (!b || b.length < 8) return false;
  const pdf = b.subarray(0, 4).toString() === "%PDF";
  const docx = b[0] === 0x50 && b[1] === 0x4b; // zip (docx)
  const doc = b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0; // old doc
  return pdf || docx || doc;
};

// ---------- PUBLIC ----------

// POST /api/applications   (multipart, optional file field: "cv")
export const createApplication = async (req, res) => {
  let cv = null;
  try {
    // Honeypot: bots hidden field bhar dete hain, chupchaap ignore kar do
    if (str(req.body.website)) {
      return res.status(201).json({ success: true, message: "Application submitted" });
    }

    const name = str(req.body.name, 100);
    const phone = cleanPhone(req.body.phone);
    const email = str(req.body.email, 120).toLowerCase();

    if (!name) return bad(res, "Please enter your name");
    if (!phone) return bad(res, "Please enter a valid phone number");
    if (email && !isEmail(email)) return bad(res, "Please enter a valid email address");
    if (!toBool(req.body.consent)) {
      return bad(res, "Please accept the consent to submit your application");
    }

    // Job se aaya hai to job ki jaanch
    let job = null;
    const jobId = str(req.body.jobId, 40);
    if (jobId) {
      if (!mongoose.isValidObjectId(jobId)) return bad(res, "Invalid job");
      job = await Job.findById(jobId);
      if (!isJobOpen(job)) {
        return bad(res, "This job is no longer accepting applications");
      }
    }

    // CV
    if (req.file) {
      if (!hasValidCvSignature(req.file)) {
        return bad(res, "Invalid file. Please upload your CV as PDF, DOC or DOCX");
      }
      const ext = CV_EXT[req.file.mimetype] || ".pdf";
      const publicId = `velnorix/cvs/${crypto.randomUUID()}${ext}`;
      await uploadPrivateFile(req.file.buffer, publicId);
      cv = {
        publicId,
        originalName: str(req.file.originalname, 120),
        mimeType: req.file.mimetype,
        size: req.file.size,
      };
    }

    await Application.create({
      job: job?._id || null,
      jobTitle: job?.title || "",
      jobSlug: job?.slug || "",
      jobCountry: job?.country || "",
      source: job ? "job" : "recruitment",
      position: str(req.body.position, 100),
      category: str(req.body.category, 60),
      name,
      phone,
      email,
      experience: str(req.body.experience, 40),
      preferredLocation: str(req.body.preferredLocation, 60),
      message: str(req.body.message, 1500),
      cv,
      consent: true,
    });

    res.status(201).json({ success: true, message: "Application submitted" });
  } catch (error) {
    if (cv) await deletePrivateFile(cv.publicId).catch(() => {});
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Could not submit your application. Please try again.",
    });
  }
};

// ---------- ADMIN ----------

// GET /api/applications?status=new&job=<id>&search=ravi&page=1&limit=20
export const getApplications = async (req, res) => {
  try {
    const { page, limit, skip } = getPaging(req.query);
    const filter = {};

    if (STATUSES.includes(req.query.status)) filter.status = req.query.status;

    const jobId = str(req.query.job, 40);
    if (jobId && mongoose.isValidObjectId(jobId)) filter.job = jobId;

    const search = str(req.query.search, 60);
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [
        { name: rx },
        { phone: rx },
        { email: rx },
        { jobTitle: rx },
        { position: rx },
      ];
    }

    const [applications, total, grouped] = await Promise.all([
      Application.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit),
      Application.countDocuments(filter),
      Application.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    ]);

    const counts = { new: 0, contacted: 0, shortlisted: 0, rejected: 0 };
    grouped.forEach((g) => {
      counts[g._id] = g.count;
    });

    res.status(200).json({
      success: true,
      applications,
      total,
      page,
      pages: Math.ceil(total / limit) || 1,
      counts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/applications/:id   { status?, notes? }
export const updateApplication = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const application = await Application.findById(req.params.id);
    if (!application) return notFound(res);

    if (req.body.status !== undefined) {
      if (!STATUSES.includes(req.body.status)) return bad(res, "Invalid status");
      application.status = req.body.status;
    }
    if (req.body.notes !== undefined) application.notes = str(req.body.notes, 2000);

    await application.save();
    res.status(200).json({ success: true, message: "Application updated", application });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/applications/:id/cv  (sirf logged-in admin; file backend se hoke aati hai)
export const downloadCv = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const application = await Application.findById(req.params.id);
    if (!application?.cv) {
      return res.status(404).json({ success: false, message: "No CV attached" });
    }

    const upstream = await fetch(signedPrivateUrl(application.cv.publicId));
    if (!upstream.ok || !upstream.body) {
      return res.status(502).json({ success: false, message: "Could not fetch the CV file" });
    }

    const base = application.name.replace(/[^\w\- ]+/g, "").trim() || "candidate";
    const filename = `${base}-CV${path.extname(application.cv.publicId)}`;

    res.setHeader("Content-Type", application.cv.mimeType || "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Cache-Control", "private, no-store");

    Readable.fromWeb(upstream.body).pipe(res);
  } catch (error) {
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
};

// DELETE /api/applications/:id
export const deleteApplication = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const application = await Application.findById(req.params.id);
    if (!application) return notFound(res);

    if (application.cv?.publicId) {
      await deletePrivateFile(application.cv.publicId).catch(() => {});
    }
    await application.deleteOne();

    res.status(200).json({ success: true, message: "Application deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};