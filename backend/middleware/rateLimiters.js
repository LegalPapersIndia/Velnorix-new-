import rateLimit from "express-rate-limit";

// Public forms (application, enquiry, order) ke liye
export const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: () => (process.env.NODE_ENV === "production" ? 15 : 200),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions from your network. Please try again later.",
  },
});