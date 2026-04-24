const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
  status: { type: String, enum: ['Active', 'InActive'], default: 'Active' },
  profilePic: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
