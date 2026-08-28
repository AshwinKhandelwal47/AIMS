// const mongoose = require('mongoose');
import mongoose from "mongoose";
const courseSchema = new mongoose.Schema({
  courseCode: {
    type: String,
    unique: true,
    required: true,
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  // Add these fields to specify target students
  branches: [
    {
      type: String,
      enum: ['CSE', 'EE', 'CE', 'ECE', 'IT'],
    },
  ],
  batches: [
    {
      type: Number, // e.g., [2022, 2023]
      enum: [2022, 2023, 2024, 2025, 2026]
    }],
  degrees: [
    {
      type: String,
      enum: ['BTECH', 'MTECH', 'PHD'],
    },
  ],
});

//module.exports = mongoose.model('Course', courseSchema); 
export const Course = mongoose.model('Course', courseSchema);