const mongoose = require('mongoose');

const DesignSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters'],
  },
  image: {
    type: String,
    required: [true, 'Please add an image URL'],
  },
  thumbnail: {
    type: String,
  },
  tags: [String],
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: [
      'Landing Page',
      'Dashboard',
      'Mobile App',
      'E-commerce',
      'Login/Signup',
      'Cards',
      'Nav/Sidebar',
      'Other',
    ],
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  likes: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
    },
  ],
  bookmarks: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Design', DesignSchema);
