const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  type: { type: String, required: true }, // 'quiz', 'interview', 'coding', 'resume'
  title: String,
  question: String,
  options: [String],
  answer: String,
  description: String
});

module.exports = mongoose.model('Question', questionSchema);
