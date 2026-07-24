const Slot = require("../models/Slot");
const Sport = require("../models/Sport");
const asyncHandler = require("../middleware/asyncHandler");

// Helper to format time HH:mm
const formatTime = (minutes) => {
  const hrs = Math.floor(minutes / 60).toString().padStart(2, "0");
  const mins = (minutes % 60).toString().padStart(2, "0");
  return `${hrs}:${mins}`;
};

// Helper to parse HH:mm into total minutes
const parseMinutes = (timeStr) => {
  const [hrs, mins] = timeStr.split(":").map(Number);
  return hrs * 60 + mins;
};

// @desc    Get available slots for a sport and date
// @route   GET /api/slots/available?sport=cricket-nets&date=2026-07-25
// @access  Public
exports.getAvailableSlots = asyncHandler(async (req, res) => {
  const { sport: sportSlug, date } = req.query;

  if (!sportSlug || !date) {
    return res.status(400).json({ success: false, message: "Please provide sport slug and date" });
  }

  const sport = await Sport.findOne({ slug: sportSlug });
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport not found" });
  }

  const slots = await Slot.find({ sport: sport._id, date }).sort({ startTime: 1 });
  res.status(200).json({ success: true, count: slots.length, data: slots });
});

// Admin Controllers
exports.getAllSlotsAdmin = asyncHandler(async (req, res) => {
  const { sport, date } = req.query;
  let filter = {};

  if (sport) {
    const s = await Sport.findOne({ slug: sport });
    if (s) filter.sport = s._id;
  }
  if (date) {
    filter.date = date;
  }

  const slots = await Slot.find(filter)
    .populate("sport", "name slug")
    .sort({ date: 1, startTime: 1 });

  res.status(200).json({ success: true, count: slots.length, data: slots });
});

// @desc    Bulk generate slots for a sport across a date range
// @route   POST /api/admin/slots/bulk-generate
// @access  Private (Admin)
exports.bulkGenerateSlots = asyncHandler(async (req, res) => {
  const { sportId, startDate, daysCount } = req.body;

  if (!sportId || !startDate) {
    return res.status(400).json({ success: false, message: "Please provide sportId and startDate" });
  }

  const sport = await Sport.findById(sportId);
  if (!sport) {
    return res.status(404).json({ success: false, message: "Sport not found" });
  }

  const duration = sport.slotDurationMinutes || 60;
  const startMins = parseMinutes(sport.operatingHours.open || "08:00");
  const endMins = parseMinutes(sport.operatingHours.close || "23:00");

  const createdSlots = [];
  const daysToGenerate = daysCount || 14;

  const start = new Date(startDate);

  for (let d = 0; d < daysToGenerate; d++) {
    const current = new Date(start);
    current.setDate(current.getDate() + d);
    const dateStr = current.toISOString().split("T")[0];

    for (let m = startMins; m + duration <= endMins; m += duration) {
      const startTime = formatTime(m);
      const endTime = formatTime(m + duration);

      try {
        const existing = await Slot.findOne({ sport: sport._id, date: dateStr, startTime });
        if (!existing) {
          const newSlot = await Slot.create({
            sport: sport._id,
            date: dateStr,
            startTime,
            endTime,
            isBooked: false,
            isBlocked: false,
          });
          createdSlots.push(newSlot);
        }
      } catch (err) {
        // Ignore duplicate key errors if already exists
      }
    }
  }

  res.status(201).json({
    success: true,
    message: `Generated ${createdSlots.length} new slots for ${sport.name} over ${daysToGenerate} days`,
    createdCount: createdSlots.length,
  });
});

// @desc    Toggle block/unblock slot
// @route   PUT /api/admin/slots/:id/toggle-block
// @access  Private (Admin)
exports.toggleBlockSlot = asyncHandler(async (req, res) => {
  const slot = await Slot.findById(req.params.id);
  if (!slot) {
    return res.status(404).json({ success: false, message: "Slot not found" });
  }

  if (slot.isBooked) {
    return res.status(400).json({ success: false, message: "Cannot block a slot that is already booked" });
  }

  slot.isBlocked = !slot.isBlocked;
  await slot.save();

  res.status(200).json({
    success: true,
    message: `Slot is now ${slot.isBlocked ? "blocked" : "unblocked"}`,
    data: slot,
  });
});

exports.deleteSlot = asyncHandler(async (req, res) => {
  const slot = await Slot.findByIdAndDelete(req.params.id);
  if (!slot) {
    return res.status(404).json({ success: false, message: "Slot not found" });
  }
  res.status(200).json({ success: true, message: "Slot deleted successfully" });
});
