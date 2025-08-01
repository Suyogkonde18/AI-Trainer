const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  markModuleComplete,
  getUserProgress,
  getUserCompletedModules,
} = require("../controllers/progressController");

// Mark module as complete and get certificate
router.post("/complete/:moduleId", auth, markModuleComplete);


// Get all progress (completed + incomplete)
router.get("/", auth, getUserProgress);

// Get only completed modules with full module info
router.get("/completed/modules/:id", auth, getUserCompletedModules);

module.exports = router;
