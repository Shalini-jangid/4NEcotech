const Availability = require('../models/Availability');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const moment = require('moment-timezone');

// Get owner's availability for a specific local date
exports.getAvailability = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ schedulingLink: username });
    if (!user) return res.status(404).json({ message: 'User not found' });

    let availability = await Availability.findOne({ userId: user._id });
    if (!availability) {
      // Default availability if none set
      return res.json({ 
        user: { name: user.name, timezone: user.timezone },
        availability: null 
      });
    }

    res.json({ 
      user: { name: user.name, timezone: user.timezone },
      availability 
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Update own availability
exports.updateAvailability = async (req, res) => {
  try {
    const { days, timezone, meetingDuration } = req.body;
    let availability = await Availability.findOne({ userId: req.user.id });

    if (availability) {
      availability.days = days;
      availability.timezone = timezone;
      availability.meetingDuration = meetingDuration;
    } else {
      availability = new Availability({
        userId: req.user.id,
        days,
        timezone,
        meetingDuration,
      });
    }

    await availability.save();
    res.json(availability);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

const outlookController = require('./outlookController');

// Book an appointment
exports.bookAppointment = async (req, res) => {
  try {
    const { username } = req.params;
    const { guestEmail, guestName, startTime, endTime, timezone, title, description } = req.body;

    const user = await User.findOne({ schedulingLink: username });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const appointment = new Appointment({
      userId: user._id,
      guestEmail,
      guestName,
      startTime,
      endTime,
      timezone,
      title,
      description,
    });

    await appointment.save();

    // Sync to Outlook if connected
    if (user.outlookRefreshToken) {
      await outlookController.syncEvent(user, appointment);
    }


    res.json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Get own appointments
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user.id }).sort({ startTime: 1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
