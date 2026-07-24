const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getMe } = require("../controllers/authController");
const { registerValidation, loginValidation } = require("../middleware/validate");
const { protect } = require("../middleware/auth");

router.post("/register", registerValidation, registerUser);
router.post("/login", loginValidation, loginUser);
router.get("/me", protect, getMe);

module.exports = router;
