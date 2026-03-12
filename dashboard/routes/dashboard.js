const { Router } = require('express');
const { requireAuth, requireGuildAccess } = require('../middlewares/auth');
const { getConfig } = require('../../src/services/guildConfigService');

const router = Router();

router.get('/', requireAuth, (req, res) => {
  const botGuilds = res.locals.client.guilds.cache;

  const manageable = req.session.guilds.filter((g) => {
    const hasPermission = (BigInt(g.permissions) & BigInt(0x20)) === BigInt(0x20);
    return hasPermission;
  });

  const guilds = manageable.map((g) => ({
    ...g,
    hasBot: botGuilds.has(g.id),
    iconURL: g.icon
      ? `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png`
      : null,
  }));

  res.render('guilds', { guilds });
});

router.get('/:guildId', requireAuth, requireGuildAccess, async (req, res) => {
  const { guildId } = req.params;
  const config = await getConfig(guildId);
  const guild = res.locals.client.guilds.cache.get(guildId);

  if (!guild) {
    return res.render('error', {
      message: "NexusBot isn't in that server. Invite it first!",
    });
  }

  const textChannels = guild.channels.cache
    .filter((c) => c.type === 0)
    .map((c) => ({ id: c.id, name: c.name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const categories = guild.channels.cache
    .filter((c) => c.type === 4)
    .map((c) => ({ id: c.id, name: c.name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const roles = guild.roles.cache
    .filter((r) => r.id !== guild.id && !r.managed)
    .map((r) => ({ id: r.id, name: r.name }))
    .sort((a, b) => b.position - a.position);

  res.render('guild-settings', {
    guild,
    config: config || {},
    textChannels,
    categories,
    roles,
    success: req.query.saved === '1',
  });
});

module.exports = router;
