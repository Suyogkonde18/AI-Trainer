const Progress = require("../models/Progress");
const mongoose = require("mongoose");

// POST /progress/complete/:moduleId
const markModuleComplete = async (req, res) => {
  const { moduleId } = req.params;
  const userId = req.user.id;

  try {
    if (!mongoose.Types.ObjectId.isValid(moduleId)) {
      return res.status(400).json({ message: "Invalid module ID" });
    }

    let progress = await Progress.findOneAndUpdate(
      { userId, moduleId },
      { completed: true },
      { upsert: true, new: true }
    );

    const certificateUrl = `${process.env.BASE_URL || 'http://localhost:5000'}/certificates/sample-certificate.pdf`;

    res.status(200).json({
      message: "Module marked as complete",
      certificateUrl,
      progress,
    });
  } catch (error) {
    console.error("Error marking module as complete:", error);
    res.status(500).json({ message: "Failed to mark module as complete" });
  }
};

// GET /progress
const getUserProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user.id }).populate("moduleId");
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /progress/completed/modules
const getUserCompletedModules = async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.user.id, completed: true }).populate("moduleId");
    const completedModules = progress.map(p => p.moduleId);
    res.json({ completedModules });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  markModuleComplete,
  getUserProgress,
  getUserCompletedModules,
};
