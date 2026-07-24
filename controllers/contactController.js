const ContactQuery = require("../models/ContactQuery");
const { sendContactEmail } = require("../config/mailer");

// @route  POST /api/contact
// @access Public
const submitContactQuery = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const query = await ContactQuery.create({ name, email, message });

    // Email sending shouldn't block or fail the saved-query response
    try {
      await sendContactEmail({ name, email, message });
    } catch (emailError) {
      console.error("Failed to send contact email:", emailError.message);
    }

    res.status(201).json({
      success: true,
      message: "Thanks for reaching out! We'll get back to you within 24 hours.",
      query,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while submitting query", error: error.message });
  }
};

// @route  GET /api/contact
// @access Private/Admin
const getAllQueries = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};

    const queries = await ContactQuery.find(filter).sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: queries.length, queries });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while fetching queries", error: error.message });
  }
};

// @route  PATCH /api/contact/:id/status
// @access Private/Admin
const updateQueryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["new", "read", "replied"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const query = await ContactQuery.findByIdAndUpdate(req.params.id, { status }, { new: true });

    if (!query) {
      return res.status(404).json({ success: false, message: "Query not found" });
    }

    res.status(200).json({ success: true, query });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error while updating query", error: error.message });
  }
};

module.exports = { submitContactQuery, getAllQueries, updateQueryStatus };
