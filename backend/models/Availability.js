const mongoose = require('mongoose');

const AvailabilitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  days: {
    monday: {
      enabled: { type: Boolean, default: true },
      slots: [{ start: String, end: String }], // e.g., "09:00", "17:00"
    },
    tuesday: {
      enabled: { type: Boolean, default: true },
      slots: [{ start: String, end: String }],
    },
    wednesday: {
      enabled: { type: Boolean, default: true },
      slots: [{ start: String, end: String }],
    },
    thursday: {
      enabled: { type: Boolean, default: true },
      slots: [{ start: String, end: String }],
    },
    friday: {
      enabled: { type: Boolean, default: true },
      slots: [{ start: String, end: String }],
    },
    saturday: {
      enabled: { type: Boolean, default: false },
      slots: [{ start: String, end: String }],
    },
    sunday: {
      enabled: { type: Boolean, default: false },
      slots: [{ start: String, end: String }],
    },
  },
  timezone: {
    type: String,
    required: true,
  },
  meetingDuration: {
    type: Number, // in minutes
    default: 30,
  },
});

module.exports = mongoose.model('Availability', AvailabilitySchema);
