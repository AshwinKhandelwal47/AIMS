// const mongoose = require('mongoose');
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
    lowercase: true,
  },
  role: {
    type: String,
    enum: ['admin', 'faculty', 'student'],
    required: true,
  },
  facultyAdvisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  // Add these fields for students
  batch: {
    type: Number,
  },   // e.g., 2023
  branch: {
    type: String,
    enum: ['CSE', 'EE', 'Civil', "ECE", "IT"],
  },
  degree: {
    type: String,
    enum: ['BTECH', 'MTECH', "PHD"],
  },
  // Fields for OTP-based login, if still applicable
  otp: String,
  otpExpires: Date,
});

// module.exports = mongoose.model('User', userSchema);
export const User = mongoose.model('User', userSchema); 