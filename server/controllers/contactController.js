const ContactMessage = require("../models/ContactMessage");
const asyncHandler = require("../middleware/asyncHandler");

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
exports.submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Please provide name, email, and message" });
  }

  const contactMsg = await ContactMessage.create({
    name,
    email,
    phone: phone || "",
    subject: subject || "General Inquiry",
    message,
  });

  res.status(201).json({
    success: true,
    message: "Thank you for reaching out! We will get back to you shortly.",
    data: contactMsg,
  });
});

// ADMIN CONTROLLERS
exports.getContactMessagesAdmin = asyncHandler(async (req, res) => {
  const messages = await ContactMessage.find({}).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: messages.length, data: messages });
});

exports.markMessageReadAdmin = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findById(req.params.id);
  if (!msg) {
    return res.status(404).json({ success: false, message: "Message not found" });
  }

  msg.isRead = !msg.isRead;
  await msg.save();

  res.status(200).json({ success: true, data: msg });
});

exports.deleteContactMessageAdmin = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!msg) {
    return res.status(404).json({ success: false, message: "Message not found" });
  }
  res.status(200).json({ success: true, message: "Message deleted successfully" });
});
