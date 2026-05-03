require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import data (always available)
const sampleData = require('./data');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection (optional - works without it)
let useMongo = false;
let Question;

try {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/placementdb')
    .then(() => {
      console.log('✅ MongoDB Connected');
      useMongo = true;
    })
    .catch(err => {
      console.log('❌ MongoDB Error:', err.message);
      console.log('📦 Using local data.js instead (65+ questions)');
    });

  Question = require('./models/Question');

  // Seed data on connect
  mongoose.connection.once('connected', async () => {
    try {
      await Question.deleteMany({});
      await Question.insertMany(sampleData);
      console.log('📦 Sample data seeded! (' + sampleData.length + ' questions loaded)');
    } catch (err) {
      console.log('⚠️ Seed skip:', err.message);
    }
  });
} catch (err) {
  console.log('📦 MongoDB not available - using data.js');
}

// Helper to get data (Mongo or local)
function getLocalData(type) {
  return sampleData.filter(item => item.type === type);
}

// ========== API ROUTES ==========

// Quiz Routes
app.get('/api/quizzes', async (req, res) => {
  try {
    if (useMongo && Question) {
      const quizzes = await Question.find({type: 'quiz'});
      if (quizzes.length > 0) return res.json(quizzes);
    }
  } catch (err) {}
  res.json(getLocalData('quiz'));
});

app.post('/api/quizzes', async (req, res) => {
  try {
    if (useMongo && Question) {
      const quiz = new Question({...req.body, type: 'quiz'});
      await quiz.save();
      return res.json(quiz);
    }
  } catch (err) {}
  // Add to local array (in-memory only)
  const newQuiz = {...req.body, type: 'quiz'};
  sampleData.push(newQuiz);
  res.json(newQuiz);
});

// Interview Questions
app.get('/api/interviews', async (req, res) => {
  try {
    if (useMongo && Question) {
      const interviews = await Question.find({type: 'interview'});
      if (interviews.length > 0) return res.json(interviews.map(q => q.question || q.description));
    }
  } catch (err) {}
  const data = getLocalData('interview');
  res.json(data.map(q => q.question || q.description));
});

// Coding Challenges
app.get('/api/coding', async (req, res) => {
  try {
    if (useMongo && Question) {
      const coding = await Question.find({type: 'coding'});
      if (coding.length > 0) return res.json(coding);
    }
  } catch (err) {}
  res.json(getLocalData('coding'));
});

// Resume Tips
app.get('/api/resume', async (req, res) => {
  try {
    if (useMongo && Question) {
      const resumeTips = await Question.find({type: 'resume'});
      if (resumeTips.length > 0) return res.json(resumeTips.map(q => q.question || q.description));
    }
  } catch (err) {}
  const data = getLocalData('resume');
  res.json(data.map(q => q.question || q.description));
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log('');
  console.log('🚀 Server running: http://localhost:' + PORT);
  console.log('📋 Loaded: ' + getLocalData('quiz').length + ' Quizzes');
  console.log('📋 Loaded: ' + getLocalData('interview').length + ' Interview Questions');
  console.log('📋 Loaded: ' + getLocalData('coding').length + ' Coding Challenges');
  console.log('📋 Loaded: ' + getLocalData('resume').length + ' Resume Tips');
  console.log('');
  console.log('💡 Open browser: http://localhost:' + PORT);
  console.log('');
});

