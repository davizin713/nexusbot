const { Router } = require('express');
const router = Router();

// Auto-extract CLIENT_ID from bot token
function extractClientId(token) {
  if (!token) return null;
  try {
    return Buffer.from(token.split('.')[0], 'base64').toString();
  } catch {
    return null;
  }
}

const CLIENT_ID = process.env.CLIENT_ID || extractClientId(process.env.BOT_TOKEN);
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const PORT = process.env.DASHBOARD_PORT || 3000;
const CALLBACK_URL = process.env.CALLBACK_URL || `http://localhost:${PORT}/auth/callback`;
const SCOPES = 'identify guilds';

router.get('/login', (req, res) => {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    return res.render('error', {
      message: 'OAuth2 not configured. Add CLIENT_SECRET to your .env file. CLIENT_ID was auto-detected from your bot token.',
    });
  }

  const authUrl =
    `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(CALLBACK_URL)}` +
    `&response_type=code&scope=${encodeURIComponent(SCOPES)}`;

  res.redirect(authUrl);
});

router.get('/callback', async (req, res) => {
  const { code } = req.query;
  if (!code) return res.redirect('/');

  try {
    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        grant_type: 'authorization_code',
        code,
        redirect_uri: CALLBACK_URL,
      }),
    });

    const tokenData = await tokenRes.json();

    if (!tokenData.access_token) {
      console.error('OAuth token error:', tokenData);
      return res.redirect('/auth/login');
    }

    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const user = await userRes.json();

    const guildsRes = await fetch('https://discord.com/api/users/@me/guilds', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const guilds = await guildsRes.json();

    req.session.user = user;
    req.session.guilds = guilds;
    req.session.token = tokenData.access_token;

    res.redirect('/dashboard');
  } catch (err) {
    console.error('OAuth error:', err);
    res.redirect('/');
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;