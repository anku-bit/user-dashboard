const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/userdashboard';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    seedData();
  })
  .catch(err => console.error('❌ MongoDB Error:', err));

// Routes
app.use('/api/users', require('./routes/userRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// Seed initial data
async function seedData() {
  const User = require('./models/User');
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany([
      { fullName: 'Hardik Mistry', email: 'hardik@email.com', gender: 'Male', status: 'Active', profilePic: '' },
      { fullName: 'Meet Prajapati', email: 'meet@email.com', gender: 'Male', status: 'InActive', profilePic: '' },
      { fullName: 'Nilay Dave', email: 'nilay@email.com', gender: 'Male', status: 'InActive', profilePic: '' },
      { fullName: 'Ashish Paregi', email: 'ashish@email.com', gender: 'Female', status: 'Active', profilePic: '' },
      { fullName: 'Priya Sharma', email: 'priya@email.com', gender: 'Female', status: 'Active', profilePic: '' },
      { fullName: 'Rahul Verma', email: 'rahul@email.com', gender: 'Male', status: 'Active', profilePic: '' },
    ]);
    console.log('✅ Sample data seeded');
  }
}
