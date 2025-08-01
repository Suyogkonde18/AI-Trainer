const mongoose = require("mongoose");

const ModuleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  pptUrl: {
    type: String
  },
  videoUrls: {
    type: [String], // ✅ Must be an array of strings
    default: []
  }
});

module.exports = mongoose.model("Module", ModuleSchema);
