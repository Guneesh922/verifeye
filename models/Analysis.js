const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
  status: String,
  confidence: Number,
  ai_analysis: String,
  metadata_count: Number,
  reverse_hits: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analysis', AnalysisSchema);