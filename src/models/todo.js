const mongoose = require('mongoose');

// ─── Define Schema ─────────────────────────────────
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true   // Adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Todo', todoSchema);
