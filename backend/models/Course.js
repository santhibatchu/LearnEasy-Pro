const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
  fileType: { type: String, enum: ["video", "pdf", "doc", "other"], required: true },
  url: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now }
});

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,

  instructor: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true
  },

  // Course materials
  content: [MaterialSchema],

  // learners enrolled
  learners: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  // access requests from learners
  accessRequests: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      status: { 
        type: String, 
        enum: ["pending", "approved", "rejected"], 
        default: "pending" 
      }
    }
  ]
});

module.exports = mongoose.model('Course', CourseSchema);
