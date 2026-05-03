const mongoose = require('mongoose');

const codingSchema = new mongoose.Schema({
  title: String,
  problem: String,
  solution: String
}, { timestamps: true });

module.exports = mongoose.model('CodingChallenge', codingSchema);
