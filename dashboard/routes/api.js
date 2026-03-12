const { Router } = require('express');
const { requireAuth, requireGuildAccess } = require('../middlewares/auth');
const { updateConfig, invalidateCache } = require('../../src/services/guildConfigService');

const router = Router();

router.post(
  '/guilds/:guildId/config',
  requireAuth,
  requireGuildAccess,
  async (req, res) => {
    const { guildId } = req.params;
    const {
      logChannelId,
      welcomeChannelId,
      welcomeMessage,
      autoroleId,
      ticketCategoryId,
      staffRoleId,
      ticketPanelTitle,
      ticketPanelMessage,
      ticketPanelColor,
      ticketButtonText,
      ticketButtonColor
    } = req.body;

    try {
      await updateConfig(guildId, {
        logChannelId: logChannelId || null,
        welcomeChannelId: welcomeChannelId || null,
        welcomeMessage: welcomeMessage || null,
        autoroleId: autoroleId || null,
        ticketCategoryId: ticketCategoryId || null,
        staffRoleId: staffRoleId || null,
        ticketPanelTitle: ticketPanelTitle || null,
        ticketPanelMessage: ticketPanelMessage || null,
        ticketPanelColor: ticketPanelColor || null,
        ticketButtonText: ticketButtonText || null,
        ticketButtonColor: ticketButtonColor || null
      });

      invalidateCache(guildId);
      res.redirect(`/dashboard/${guildId}?saved=1`);
    } catch (err) {
      console.error('Config save error:', err);
      res.status(500).render('error', { message: 'Failed to save settings.' });
    }
  }
);

module.exports = router;