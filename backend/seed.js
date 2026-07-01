const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');

dotenv.config();

const seedJobs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // 1. Ensure we have a recruiter
    let recruiter = await User.findOne({ role: 'recruiter' });
    
    if (!recruiter) {
      console.log('ℹ️ No recruiter found. Creating a test recruiter...');
      recruiter = await User.create({
        name: 'Test Recruiter',
        email: 'recruiter@test.com',
        password: 'password123',
        role: 'recruiter'
      });
      console.log('✅ Recruiter created');
    }

    // 2. Clear existing jobs (Optional)
    // await Job.deleteMany({});
    // console.log('🗑️ Existing jobs cleared');

    // 3. Define sample jobs
    const sampleJobs = [
      {
        title: 'Senior Frontend Developer',
        company: 'TechFlow Solutions',
        location: 'Remote',
        salary: '$120k - $150k',
        description: 'We are looking for an experienced React developer to lead our frontend team. You will be responsible for architecting scalable UI components and mentoring junior devs.',
        jobType: 'Remote',
        skills: ['React', 'TypeScript', 'Redux', 'Tailwind CSS'],
        postedBy: recruiter._id,
      },
      {
        title: 'Backend Engineer (Node.js)',
        company: 'DataStream Systems',
        location: 'New York, NY',
        salary: '$130k - $160k',
        description: 'Join our core platform team to build high-performance microservices using Node.js, Express, and MongoDB. Experience with Redis and Kafka is a plus.',
        jobType: 'Full-time',
        skills: ['Node.js', 'Express', 'MongoDB', 'Docker'],
        postedBy: recruiter._id,
      },
      {
        title: 'Full Stack Intern',
        company: 'CloudNine Startup',
        location: 'San Francisco, CA',
        salary: '$5k / month',
        description: 'A great opportunity for students or bootcamp grads to work on real-world projects using the MERN stack. You will work closely with our senior architect.',
        jobType: 'Internship',
        skills: ['JavaScript', 'HTML/CSS', 'Node.js', 'React'],
        postedBy: recruiter._id,
      },
      {
        title: 'UI/UX Designer',
        company: 'Creative Pixel',
        location: 'Austin, TX',
        salary: '$90k - $110k',
        description: 'We need a creative designer to craft beautiful and intuitive user experiences for our fintech clients. Proficiency in Figma and Adobe Creative Suite is required.',
        jobType: 'Contract',
        skills: ['Figma', 'Adobe XD', 'UI Design', 'Wireframing'],
        postedBy: recruiter._id,
      },
      {
        title: 'Software Development Engineer II',
        company: 'Amazon Web Services',
        location: 'Seattle, WA',
        salary: '$160k - $200k',
        description: 'Work on the next generation of serverless computing. You will solve complex distributed systems problems and impact millions of customers.',
        jobType: 'Full-time',
        skills: ['Java', 'Python', 'AWS', 'Distributed Systems'],
        postedBy: recruiter._id,
      }
    ];

    // 4. Insert jobs
    await Job.insertMany(sampleJobs);
    console.log('🚀 Successfully added 5 sample jobs!');

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedJobs();
