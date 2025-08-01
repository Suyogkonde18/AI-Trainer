const Module = require("../models/Module");

// Get all modules
exports.getAllModules = async (req, res) => {
  try {
    const modules = await Module.find();
    res.json(modules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get module by ID
exports.getModuleById = async (req, res) => {
  try {
    const moduleId = req.params.id;
    const module = await Module.findById(moduleId);
    if (!module) {
      return res.status(404).json({ message: "Module not found" });
    }
    res.json(module);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new module
exports.addModule = async (req, res) => {
  try {
    const { title, description, pptUrl, videoUrls } = req.body;
    const module = new Module({ title, description, pptUrl, videoUrls });
    await module.save();
    res.status(201).json(module);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
