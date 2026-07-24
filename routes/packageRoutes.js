const express = require("express");
const router = express.Router();
const { createPackage, getAllPackages, getAdminPackages, updatePackage, deletePackage } = require("../controllers/packageController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", getAllPackages); // Public (For Home Page)
router.get("/admin", protect, adminOnly, getAdminPackages); // Admin Only
router.post("/", protect, adminOnly, createPackage);
router.patch("/:id", protect, adminOnly, updatePackage);
router.delete("/:id", protect, adminOnly, deletePackage);

module.exports = router;