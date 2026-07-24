const { body, validationResult } = require("express-validator");

// Runs after any validation chain to collect and return errors uniformly
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  handleValidationErrors,
];

const loginValidation = [
  body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidationErrors,
];

const bookingValidation = [
  body("lane").trim().notEmpty().withMessage("Lane is required"),
  body("date")
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage("Date must be in YYYY-MM-DD format"),
  body("startTime")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("Start time must be in HH:mm 24-hour format"),
  body("duration").isFloat({ min: 0.5 }).withMessage("Duration must be at least 0.5 hours"),
  body("players").optional().isInt({ min: 1 }).withMessage("Players must be at least 1"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  handleValidationErrors,
];

const contactValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  body("message").trim().isLength({ min: 5 }).withMessage("Message must be at least 5 characters"),
  handleValidationErrors,
];

module.exports = {
  handleValidationErrors,
  registerValidation,
  loginValidation,
  bookingValidation,
  contactValidation,
};
