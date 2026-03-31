const express = require('express');
const router = express.Router();
const outlookController = require('../controllers/outlookController');
const authMiddleware = require('../middleware/auth');

router.get('/outlook/auth', authMiddleware, outlookController.getAuthUrl);
router.get('/outlook/callback', outlookController.callback);

module.exports = router;
