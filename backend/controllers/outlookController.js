const axios = require('axios');
const User = require('../models/User');

const CLIENT_ID = process.env.MICROSOFT_CLIENT_ID;
const CLIENT_SECRET = process.env.MICROSOFT_CLIENT_SECRET;
const REDIRECT_URI = process.env.MICROSOFT_REDIRECT_URI;
const SCOPES = 'https://graph.microsoft.com/Calendars.ReadWrite offline_access';

exports.getAuthUrl = (req, res) => {
  const url = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${CLIENT_ID}&response_type=code&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_mode=query&scope=${encodeURIComponent(SCOPES)}&state=${req.user.id}`;
  res.json({ url });
};

exports.callback = async (req, res) => {
  const { code, state } = req.query;
  try {
    const response = await axios.post(
      'https://login.microsoftonline.com/common/oauth2/v2.0/token',
      new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        code,
        redirect_uri: REDIRECT_URI,
        grant_type: 'authorization_code',
      }).toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );

    const { refresh_token } = response.data;
    const userId = state;

    await User.findByIdAndUpdate(userId, {
      outlookRefreshToken: refresh_token,
    });

    res.redirect(`${process.env.FRONTEND_URL}/dashboard?status=success`);
  } catch (err) {
    console.error('Outlook Auth Error:', err.response?.data || err.message);
    res.redirect(`${process.env.FRONTEND_URL}/dashboard?status=error`);
  }
};

exports.syncEvent = async (user, appointment) => {
  if (!user.outlookRefreshToken) return;

  try {
    // Get fresh access token
    const tokenResponse = await axios.post(
      'https://login.microsoftonline.com/common/oauth2/v2.0/token',
      new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        refresh_token: user.outlookRefreshToken,
        grant_type: 'refresh_token',
      }).toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );

    const accessToken = tokenResponse.data.access_token;

    // Create event via Microsoft Graph
    const event = {
      subject: appointment.title,
      body: {
        contentType: 'HTML',
        content: appointment.description || 'Scheduler Meeting',
      },
      start: {
        dateTime: appointment.startTime.toISOString(),
        timeZone: appointment.timezone || 'UTC',
      },
      end: {
        dateTime: appointment.endTime.toISOString(),
        timeZone: appointment.timezone || 'UTC',
      },
      attendees: [
        {
          emailAddress: {
            address: appointment.guestEmail,
            name: appointment.guestName,
          },
          type: 'required',
        },
      ],
    };

    await axios.post(
      'https://graph.microsoft.com/v1.0/me/events',
      event,
      { headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Failed to sync event to Outlook:', err.response?.data || err.message);
  }
};
