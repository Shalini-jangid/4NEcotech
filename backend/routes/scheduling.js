const express = require('express');
const router = express.Router();
const schedulingController = require('../controllers/schedulingController');
const authMiddleware = require('../middleware/auth');

// Public routes (for guests booking)
router.get('/user/:username', schedulingController.getAvailability);
router.post('/user/:username/book', schedulingController.bookAppointment);

// Private routes (for user managing their own settings)
router.get('/appointments', authMiddleware, schedulingController.getAppointments);
router.put('/availability', authMiddleware, schedulingController.updateAvailability);

module.exports = router;
