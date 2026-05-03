const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);
