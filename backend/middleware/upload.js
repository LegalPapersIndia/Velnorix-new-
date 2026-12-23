import multer from "multer";

const storage = multer.memoryStorage();
const FIVE_MB = 5 * 1024 * 1024;

// ---------- Images (products, job poster) ----------
const imageUpload = multer({
  storage,
  limits: { fileSize: FIVE_MB },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG, WebP images are allowed"), false);
    }
  },
});

// Product images: up to 3 images per product (form field name: "images")
export const uploadProductImages = imageUpload.array("images", 3);

// Job poster: 1 image (form field name: "poster")
export const uploadJobPoster = imageUpload.single("poster");

// ---------- CV (PDF / DOC / DOCX) ----------
const cvUpload = multer({
  storage,
  limits: { fileSize: FIVE_MB, files: 1 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOC or DOCX files are allowed"), false);
    }
  },
});

// CV: 1 file (form field name: "cv")
export const uploadCv = cvUpload.single("cv");

export default imageUpload;