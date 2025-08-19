const mongoose = require("mongoose");
const SiteSchema = require("./Site");

const ProjectSchema = new mongoose.Schema({
  name: { 
    type: String, required: true 
  },
  // sites: [SiteSchema],
});

module.exports = mongoose.model("Project", ProjectSchema);
