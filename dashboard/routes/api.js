const { Router } = require('express');
const { requireAuth, requireGuildAccess } = require('../middlewares/auth');
const { updateConfig, invalidateCache } = require('../../src/services/guildConfigService');
const {
  createPanel,
  updatePanel,
  deletePanel,
  getPanel,
  sendPanel,
} = require('../../src/services/rolePanelService');

const router = Router();

// Config save (já existia)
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

// Criar painel de roles
router.post(
  '/guilds/:guildId/rolepanels',
  requireAuth,
  requireGuildAccess,
  async (req, res) => {
    const { guildId } = req.params;
    const { title, description, color, mode, channelId, options } = req.body;

    try {
      let parsedOptions = [];
      if (typeof options === 'string') {
        parsedOptions = JSON.parse(options);
      } else if (Array.isArray(options)) {
        parsedOptions = options;
      }

      // limpar opções vazias
      parsedOptions = parsedOptions.filter(
        (o) => o && o.label && o.roleId
      );

      const panel = await createPanel(guildId, {
        title: title || 'Choose Your Roles',
        description: description || 'Click to get a role.',
        color: color || '#5865f2',
        mode: mode || 'buttons',
        channelId: channelId || null,
        options: parsedOptions,
      });

      res.redirect(`/dashboard/${guildId}/rolepanels/${panel._id}?created=1`);
    } catch (err) {
      console.error('Create panel error:', err);
      res.status(500).render('error', { message: 'Failed to create panel.' });
    }
  }
);

// Atualizar painel
router.post(
  '/guilds/:guildId/rolepanels/:panelId',
  requireAuth,
  requireGuildAccess,
  async (req, res) => {
    const { guildId, panelId } = req.params;
    const { title, description, color, mode, channelId, options } = req.body;

    try {
      let parsedOptions = [];
      if (typeof options === 'string') {
        parsedOptions = JSON.parse(options);
      } else if (Array.isArray(options)) {
        parsedOptions = options;
      }

      parsedOptions = parsedOptions.filter(
        (o) => o && o.label && o.roleId
      );

      await updatePanel(panelId, {
        title: title || 'Choose Your Roles',
        description: description || 'Click to get a role.',
        color: color || '#5865f2',
        mode: mode || 'buttons',
        channelId: channelId || null,
        options: parsedOptions,
      });

      res.redirect(`/dashboard/${guildId}/rolepanels/${panelId}?saved=1`);
    } catch (err) {
      console.error('Update panel error:', err);
      res.status(500).render('error', { message: 'Failed to update panel.' });
    }
  }
);

// Enviar painel para o Discord
router.post(
  '/guilds/:guildId/rolepanels/:panelId/send',
  requireAuth,
  requireGuildAccess,
  async (req, res) => {
    const { guildId, panelId } = req.params;

    try {
      const panel = await getPanel(panelId);
      if (!panel) {
        return res.status(404).render('error', { message: 'Panel not found.' });
      }

      if (!panel.channelId) {
        return res.redirect(
          `/dashboard/${guildId}/rolepanels/${panelId}?error=nochannel`
        );
      }

      if (!panel.options.length) {
        return res.redirect(
          `/dashboard/${guildId}/rolepanels/${panelId}?error=noroles`
        );
      }

      await sendPanel(res.locals.client, panel);

      res.redirect(`/dashboard/${guildId}/rolepanels/${panelId}?sent=1`);
    } catch (err) {
      console.error('Send panel error:', err);
      res.redirect(
        `/dashboard/${guildId}/rolepanels/${panelId}?error=sendfailed`
      );
    }
  }
);

// Deletar painel
router.post(
  '/guilds/:guildId/rolepanels/:panelId/delete',
  requireAuth,
  requireGuildAccess,
  async (req, res) => {
    const { guildId, panelId } = req.params;

    try {
      await deletePanel(panelId);
      res.redirect(`/dashboard/${guildId}/rolepanels`);
    } catch (err) {
      console.error('Delete panel error:', err);
      res.status(500).render('error', { message: 'Failed to delete panel.' });
    }
  }
);

module.exports = router;