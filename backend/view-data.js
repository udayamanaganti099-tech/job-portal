const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');

dotenv.config();

const viewData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('--- Database: ' + process.env.MONGO_URI + ' ---');

    const users = await User.find({});
    console.log('\n--- USERS (' + users.length + ') ---');
    console.log(JSON.stringify(users, null, 2));

    const jobs = await Job.find({});
    console.log('\n--- JOBS (' + jobs.length + ') ---');
    console.log(JSON.stringify(jobs, null, 2));

    const applications = await Application.find({});
    console.log('\n--- APPLICATIONS (' + applications.length + ') ---');
    console.log(JSON.stringify(applications, null, 2));

    mongoose.connection.close();
  } catch (error) {
    console.error('Error viewing data:', error.message);
    process.exit(1);
  }
};

viewData();
