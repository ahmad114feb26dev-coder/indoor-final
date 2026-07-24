const Package = require("../models/Package");

// @route   POST /api/packages
// @access  Private/Admin
const createPackage = async (req, res) => {
  try {
    const newPackage = await Package.create(req.body);
    res.status(201).json({ success: true, package: newPackage });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// @route   GET /api/packages
// @access  Public (Taake normal users bhi frontend pe packages dekh sakein)
const getAllPackages = async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true });
    res.status(200).json({ success: true, count: packages.length, packages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// @route   GET /api/packages/all (Admin ke liye, inactive packages bhi dikhane ke liye)
// @access  Private/Admin
const getAdminPackages = async (req, res) => {
  try {
    const packages = await Package.find();
    res.status(200).json({ success: true, count: packages.length, packages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// @route   PATCH /api/packages/:id
// @access  Private/Admin
const updatePackage = async (req, res) => {
  try {
    const updatedPackage = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedPackage) return res.status(404).json({ success: false, message: "Package not found" });
    res.status(200).json({ success: true, package: updatedPackage });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// @route   DELETE /api/packages/:id
// @access  Private/Admin
const deletePackage = async (req, res) => {
  try {
    const deletedPackage = await Package.findByIdAndDelete(req.params.id);
    if (!deletedPackage) return res.status(404).json({ success: false, message: "Package not found" });
    res.status(200).json({ success: true, message: "Package deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = { createPackage, getAllPackages, getAdminPackages, updatePackage, deletePackage };