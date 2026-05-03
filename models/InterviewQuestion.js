const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  question: String
}, { timestamps: true });

module.exports = mongoose.model('InterviewQuestion', interviewSchema);
