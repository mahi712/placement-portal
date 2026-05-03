const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Seeding data...');

    // Clear existing
    await require('./models/Quiz').deleteMany({});
    await require('./models/InterviewQuestion').deleteMany({});
    await require('./models/CodingChallenge').deleteMany({});
    await require('./models/ResumeTip').deleteMany({});

    // Sample Quiz
    await require('./models/Quiz').insertMany([
      { question: 'What is 2+2?', options: ['3', '4', '5'], answer: '4' }
    ]);

    // Sample Interviews
    await require('./models/InterviewQuestion').insertMany([
      { question: 'Tell me about yourself.' },
      { question: 'What is OOP?' }
    ]);

    // Sample Coding
    await require('./models/CodingChallenge').insertMany([
      { title: 'FizzBuzz', problem: '1 to 100: Fizz for multiples of 3, Buzz for 5', solution: 'Use loop with % operator' }
    ]);

    // Sample Resume Tips
    await require('./models/ResumeTip').insertMany([
      { tip: 'Use action verbs like "Developed", "Led".' }
    ]);

    console.log('Sample data seeded!');
    process.exit(0);
  })
  .catch(err => console.error(err));
