import mongoose from "mongoose";
import Enquiry from "../models/Enquiry.js";
import {
  str,
  isEmail,
  cleanPhone,
  escapeRegex,
  getPaging,
} from "../utils/validators.js";

const TYPES = ["contact", "security"];
const STATUSES = ["new", "contacted", "closed"];

const bad = (res, message) => res.status(400).json({ success: false, message });
const notFound = (res) =>
  res.status(404).json({ success: false, message: "Enquiry not found" });

// ---------- PUBLIC ----------

// POST /api/enquiries   (JSON)
export const createEnquiry = async (req, res) => {
  try {
    // Honeypot
    if (str(req.body.website)) {
      return res.status(201).json({ success: true, message: "Enquiry sent" });
    }

    const type = TYPES.includes(req.body.type) ? req.body.type : null;
    if (!type) return bad(res, "Invalid enquiry type");

    const name = str(req.body.name, 100);
    const phone = cleanPhone(req.body.phone);
    const email = str(req.body.email, 120).toLowerCase();
    const subject = str(req.body.subject, 100);
    const message = str(req.body.message, 2000);

    if (!name) return bad(res, "Please enter your name");
    if (!phone) return bad(res, "Please enter a valid phone number");
    if (email && !isEmail(email)) return bad(res, "Please enter a valid email address");
    if (!subject) {
      return bad(res, type === "security" ? "Please select a service" : "Please select an enquiry type");
    }
    if (type === "contact" && !message) return bad(res, "Please tell us your requirement");

    let personnel;
    if (req.body.personnel !== undefined && req.body.personnel !== "") {
      const n = Math.floor(Number(req.body.personnel));
      if (Number.isNaN(n) || n < 1 || n > 100000) {
        return bad(res, "Please enter a valid number of personnel");
      }
      personnel = n;
    }

    await Enquiry.create({
      type,
      name,
      phone,
      email,
      company: str(req.body.company, 100),
      subject,
      personnel,
      location: str(req.body.location, 100),
      message,
    });

    res.status(201).json({ success: true, message: "Enquiry sent" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Could not send your enquiry. Please try again.",
    });
  }
};

// ---------- ADMIN ----------

// GET /api/enquiries?type=security&status=new&search=ravi&page=1
export const getEnquiries = async (req, res) => {
  try {
    const { page, limit, skip } = getPaging(req.query);
    const filter = {};

    if (TYPES.includes(req.query.type)) filter.type = req.query.type;
    if (STATUSES.includes(req.query.status)) filter.status = req.query.status;

    const search = str(req.query.search, 60);
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [
        { name: rx },
        { phone: rx },
        { email: rx },
        { company: rx },
        { subject: rx },
      ];
    }

    const [enquiries, total, grouped] = await Promise.all([
      Enquiry.find(filter).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit),
      Enquiry.countDocuments(filter),
      Enquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    ]);

    const counts = { new: 0, contacted: 0, closed: 0 };
    grouped.forEach((g) => {
      counts[g._id] = g.count;
    });

    res.status(200).json({
      success: true,
      enquiries,
      total,
      page,
      pages: Math.ceil(total / limit) || 1,
      counts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/enquiries/:id   { status?, notes? }
export const updateEnquiry = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return notFound(res);

    if (req.body.status !== undefined) {
      if (!STATUSES.includes(req.body.status)) return bad(res, "Invalid status");
      enquiry.status = req.body.status;
    }
    if (req.body.notes !== undefined) enquiry.notes = str(req.body.notes, 2000);

    await enquiry.save();
    res.status(200).json({ success: true, message: "Enquiry updated", enquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/enquiries/:id
export const deleteEnquiry = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return notFound(res);

    await enquiry.deleteOne();
    res.status(200).json({ success: true, message: "Enquiry deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};