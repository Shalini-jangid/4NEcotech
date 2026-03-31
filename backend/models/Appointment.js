const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  guestEmail: {
    type: String,
    required: true,
  },
  guestName: {
    type: String,
    required: true,
  },
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  },
  title: {
    type: String,
    default: 'Meeting',
  },
  description: {
    type: String,
    default: '',
  },
  timezone: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['scheduled', 'canceled'],
    default: 'scheduled',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
