import rateLimit from "express-rate-limit";
// Limit: max 5 request per IP per 10 minutes
export const emailLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message:
      "Too many requests from this IP, please try again after 10 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
