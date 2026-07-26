const express = require("express");
const router = express.Router();
const { authenticateJWT, authorizeRoles } = require("../middleware/auth");
const upload = require("../middleware/upload");

// Controllers
const { getDashboardStats, getAllUsersAdmin, toggleUserActiveStatus } = require("../controllers/adminController");
const { getAllSportsAdmin, createSport, updateSport, deleteSport } = require("../controllers/sportController");
const { createPackage, updatePackage, deletePackage } = require("../controllers/packageController");
const { getAllSlotsAdmin, bulkGenerateSlots, createSingleSlot, toggleBlockSlot, deleteSlot, clearUnbookedSlots } = require("../controllers/slotController");
const { getAllBookingsAdmin, updateBookingStatusAdmin, createManualBookingAdmin } = require("../controllers/bookingController");
const { getAllBlogsAdmin, createBlog, updateBlog, deleteBlog } = require("../controllers/blogController");
const { uploadGalleryImage, deleteGalleryImage } = require("../controllers/galleryController");
const { getContactMessagesAdmin, markMessageReadAdmin, deleteContactMessageAdmin } = require("../controllers/contactController");
const { updateHeroSettings } = require("../controllers/heroController");
const { createFeature, updateFeature, deleteFeature } = require("../controllers/featureController");
const { updatePremiumCard, seedPremiumCards } = require("../controllers/premiumCardController");

// Guard all admin routes
router.use(authenticateJWT, authorizeRoles("admin"));

// Dashboard
router.get("/dashboard/stats", getDashboardStats);

// Hero Section Admin
router.put("/hero", upload.single("bgImageFile"), updateHeroSettings);

// Bookings Admin
router.get("/bookings", getAllBookingsAdmin);
router.put("/bookings/:id/status", updateBookingStatusAdmin);
router.post("/bookings/manual", createManualBookingAdmin);

// Slots Admin
router.get("/slots", getAllSlotsAdmin);
router.post("/slots/bulk-generate", bulkGenerateSlots);
router.post("/slots/single", createSingleSlot);
router.post("/slots/clear-unbooked", clearUnbookedSlots);
router.put("/slots/:id/toggle-block", toggleBlockSlot);
router.delete("/slots/:id", deleteSlot);

// Sports Admin
router.get("/sports", getAllSportsAdmin);
router.post("/sports", upload.single("imageFile"), createSport);
router.put("/sports/:id", upload.single("imageFile"), updateSport);
router.delete("/sports/:id", deleteSport);

// Packages Admin
router.post("/packages", upload.single("imageFile"), createPackage);
router.put("/packages/:id", upload.single("imageFile"), updatePackage);
router.delete("/packages/:id", deletePackage);

// Features Admin
router.post("/features", upload.single("imageFile"), createFeature);
router.put("/features/:id", upload.single("imageFile"), updateFeature);
router.delete("/features/:id", deleteFeature);

// Users Admin
router.get("/users", getAllUsersAdmin);
router.put("/users/:id/toggle-active", toggleUserActiveStatus);

// Blogs Admin
router.get("/blogs", getAllBlogsAdmin);
router.post("/blogs", upload.single("imageFile"), createBlog);
router.put("/blogs/:id", upload.single("imageFile"), updateBlog);
router.delete("/blogs/:id", deleteBlog);

// Gallery Admin
router.post("/gallery", upload.single("image"), uploadGalleryImage);
router.delete("/gallery/:id", deleteGalleryImage);

// Messages Admin
router.get("/messages", getContactMessagesAdmin);
router.put("/messages/:id/read", markMessageReadAdmin);
router.delete("/messages/:id", deleteContactMessageAdmin);

// Premium Cards Admin
router.put("/premium-cards/:id", upload.single("imageFile"), updatePremiumCard);
router.post("/premium-cards/seed", seedPremiumCards);

module.exports = router;
