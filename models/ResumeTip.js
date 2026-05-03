const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  tip: String
}, { timestamps: true });

module.exports = mongoose.model('ResumeTip', resumeSchema);
