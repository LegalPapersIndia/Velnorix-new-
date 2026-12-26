// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import helmet from "helmet";
// import rateLimit from "express-rate-limit";
// import connectDB from "./config/db.js";
// import cloudinaryConnect from "./config/cloudinary.js";
// import authRoutes from "./routes/authRoutes.js";
// import productRoutes from "./routes/productRoutes.js";
// import jobRoutes from "./routes/jobRoutes.js";
// import applicationRoutes from "./routes/applicationRoutes.js";
// import enquiryRoutes from "./routes/enquiryRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";
// import dashboardRoutes from "./routes/dashboardRoutes.js";

// dotenv.config();

// // ---- Required env check (galti jaldi pakdi jaye) ----
// const required = [
//   "MONGO_URI",
//   "JWT_SECRET",
//   "CLOUDINARY_CLOUD_NAME",
//   "CLOUDINARY_API_KEY",
//   "CLOUDINARY_API_SECRET",
// ];
// const missing = required.filter((key) => !process.env[key]);
// if (missing.length > 0) {
//   console.error(`Missing environment variables: ${missing.join(", ")}`);
//   process.exit(1);
// }

// const app = express();

// // Render / Railway jaise hosts ke peeche sahi IP pehchanne ke liye
// app.set("trust proxy", 1);

// // Cloudinary images doosre domain (website) pe dikhengi
// app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

// // ---- CORS ----
// const allowedOrigins = [process.env.FRONTEND_URL, process.env.ADMIN_URL]
//   .filter(Boolean)
//   .flatMap((value) => value.split(","))
//   .map((value) => value.trim());

// app.use(
//   cors({
//     origin: (origin, callback) => {
//       // origin undefined = Postman / server-to-server
//       if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
//       callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//   })
// );

// app.use(express.json({ limit: "1mb" }));

// // ---- Rate limiting ----
// const apiLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   limit: 300,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: { success: false, message: "Too many requests, please try again later." },
// });

// const loginLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   limit: process.env.NODE_ENV === "production" ? 10 : 100,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: {
//     success: false,
//     message: "Too many login attempts. Please try again after 15 minutes.",
//   },
// });

// app.use("/api", apiLimiter);
// app.use("/api/auth/login", loginLimiter);

// // ---- Routes ----
// app.get("/", (req, res) => {
//   res.send("Velnorix API is running...");
// });

// app.get("/api/health", (req, res) => {
//   res.json({ success: true, message: "OK" });
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/jobs", jobRoutes);
// app.use("/api/applications", applicationRoutes);
// app.use("/api/enquiries", enquiryRoutes);
// app.use("/api/orders", orderRoutes);
// app.use("/api/dashboard", dashboardRoutes);

// // ---- 404 ----
// app.use((req, res) => {
//   res.status(404).json({ success: false, message: "Route not found" });
// });

// // ---- Error handler ----
// // eslint-disable-next-line no-unused-vars
// app.use((err, req, res, next) => {
//   if (err.message === "Not allowed by CORS") {
//     return res.status(403).json({ success: false, message: err.message });
//   }

//   if (err.name === "MulterError") {
//     const message =
//       err.code === "LIMIT_FILE_SIZE"
//         ? "File is too large (max 5MB)"
//         : err.code === "LIMIT_UNEXPECTED_FILE"
//         ? "Unexpected or too many files"
//         : err.message;
//     return res.status(400).json({ success: false, message });
//   }

//   if (err.message && err.message.startsWith("Only ")) {
//     return res.status(400).json({ success: false, message: err.message });
//   }

//   console.error(err);
//   res.status(500).json({
//     success: false,
//     message:
//       process.env.NODE_ENV === "production" ? "Something went wrong" : err.message,
//   });
// });

// // ---- Start ----
// const PORT = process.env.PORT || 5000;

// const start = async () => {
//   await connectDB();
//   cloudinaryConnect();
//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// };

// start();





import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import cloudinaryConnect from "./config/cloudinary.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

// ---- Required Environment Variables Check ----
const required = [
  "MONGO_URI",
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`Missing environment variables: ${missing.join(", ")}`);
  process.exit(1);
}

const app = express();

// ---- Trust Proxy ----
app.set("trust proxy", 1);

// ---- Helmet ----
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

// ---- CORS Configuration ----
const allowedOrigins = [
  "https://velnorixmanpower.com",
  "https://www.velnorixmanpower.com",
  "https://admin.velnorixmanpower.com",

  ...(process.env.FRONTEND_URL || "").split(","),
  ...(process.env.ADMIN_URL || "").split(","),
]
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

const uniqueAllowedOrigins = [...new Set(allowedOrigins)];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow Postman and server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.replace(/\/$/, "");

      if (uniqueAllowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      console.error("Blocked CORS Origin:", origin);

      return callback(new Error("Not allowed by CORS"));
    },

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],

    optionsSuccessStatus: 204,
  })
);

// ---- Body Parser ----
app.use(express.json({ limit: "1mb" }));

// ---- Rate Limiting ----
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: process.env.NODE_ENV === "production" ? 10 : 100,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many login attempts. Please try again after 15 minutes.",
  },
});

app.use("/api", apiLimiter);
app.use("/api/auth/login", loginLimiter);

// ---- Root Route ----
app.get("/", (req, res) => {
  res.send("Velnorix API is running...");
});

// ---- Health Check ----
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "OK",
  });
});

// ---- API Routes ----
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ---- 404 Handler ----
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ---- Error Handler ----
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: err.message,
    });
  }

  if (err.name === "MulterError") {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File is too large (max 5MB)"
        : err.code === "LIMIT_UNEXPECTED_FILE"
        ? "Unexpected or too many files"
        : err.message;

    return res.status(400).json({
      success: false,
      message,
    });
  }

  if (err.message && err.message.startsWith("Only ")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  console.error(err);

  res.status(500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Something went wrong"
        : err.message,
  });
});

// ---- Start Server ----
const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  cloudinaryConnect();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

    console.log(
      "Allowed CORS Origins:",
      uniqueAllowedOrigins
    );
  });
};

start();
