const SOS = require("../models/SOS");
const { analyzeEmergency } = require("../services/geminiService");

// ===============================
// Create SOS
// ===============================
const createSOS = async (req, res) => {
  try {
    const {
      name,
      phone,
      emergencyType,
      description,
      latitude,
      longitude,
    } = req.body;

    // Analyze using Gemini AI
    const aiResult = await analyzeEmergency(
      emergencyType,
      description
    );

    // Save to MongoDB
    const sos = await SOS.create({
      name,
      phone,
      emergencyType,
      description,
      latitude,
      longitude,
      priority: aiResult.priority,
      summary: aiResult.summary,
      resources: aiResult.resources,
    });

    res.status(201).json({
      success: true,
      message: "SOS Created Successfully",
      data: sos,
      aiAnalysis: aiResult,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Get All SOS Requests
// ===============================
const getAllSOS = async (req, res) => {
  try {
    const sosList = await SOS.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: sosList.length,
      data: sosList,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch SOS requests",
    });
  }
};

// ===============================
// Update SOS Status
// ===============================
const updateSOSStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const sos = await SOS.findById(id);

    if (!sos) {
      return res.status(404).json({
        success: false,
        message: "SOS not found",
      });
    }

    const allowedStatuses = [
      "Open",
      "Assigned",
      "Rescue in Progress",
      "Resolved",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    sos.status = status;

    await sos.save();

    res.status(200).json({
      success: true,
      message: "Status updated successfully",
      data: sos,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSOSStats = async (req, res) => {
  try {
    const totalSOS = await SOS.countDocuments();

    const critical = await SOS.countDocuments({ priority: "Critical" });
    const high = await SOS.countDocuments({ priority: "High" });
    const medium = await SOS.countDocuments({ priority: "Medium" });
    const low = await SOS.countDocuments({ priority: "Low" });

    const open = await SOS.countDocuments({ status: "Open" });
    const assigned = await SOS.countDocuments({ status: "Assigned" });
    const inProgress = await SOS.countDocuments({
      status: "Rescue in Progress",
    });
    const resolved = await SOS.countDocuments({
      status: "Resolved",
    });

    res.status(200).json({
      success: true,
      stats: {
        totalSOS,
        critical,
        high,
        medium,
        low,
        open,
        assigned,
        inProgress,
        resolved,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Export Controllers
// ===============================
module.exports = {
  createSOS,
  getAllSOS,
  updateSOSStatus,
  getSOSStats,
};