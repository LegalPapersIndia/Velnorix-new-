import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

// ---------- Public images ----------

// Buffer ko Cloudinary pe upload karo (resize + compress ke saath)
export const uploadToCloudinary = (fileBuffer, folder = "velnorix") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [
          { width: 1200, height: 1200, crop: "limit" },
          { quality: "auto" },
        ],
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

// Cloudinary se image hatao
export const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return null;
  return await cloudinary.uploader.destroy(publicId);
};

// ---------- Private files (CV) ----------
// "authenticated" type = bina signed URL ke koi nahi khol sakta

export const uploadPrivateFile = (fileBuffer, publicId) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "raw",
        type: "authenticated",
        public_id: publicId, // extension ke saath (jaise .pdf)
        overwrite: false,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

export const deletePrivateFile = async (publicId) => {
  if (!publicId) return null;
  return await cloudinary.uploader.destroy(publicId, {
    resource_type: "raw",
    type: "authenticated",
    invalidate: true,
  });
};

// Sirf server ke andar use hota hai (CV backend se stream hoti hai)
export const signedPrivateUrl = (publicId) =>
  cloudinary.url(publicId, {
    resource_type: "raw",
    type: "authenticated",
    sign_url: true,
    secure: true,
  });