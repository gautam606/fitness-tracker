const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  category: { type: String, enum: ['Cardio', 'Strength', 'Flexibility', 'Other'], default: 'Other' },
  duration: { type: Number, required: true }, // in minutes
  caloriesBurned: Number,
  date: { type: Date, default: Date.now },
  notes: String,
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
