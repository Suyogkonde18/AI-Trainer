const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  getAllModules,
  addModule,getModuleById
} = require("../controllers/moduleController");


router.get("/", auth, getAllModules);
router.post("/", auth, addModule);

router.get("/:id", auth,getModuleById);

module.exports = router;
