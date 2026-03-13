const { Router } = require('express');
const { requireAuth, requireGuildAccess } = require('../middlewares/auth');
const { getConfig } = require('../../src/services/guildConfigService');
const { getLeaderboard, getTotalXpForLevel } = require('../../src/services/levelService');
const { getPanels, getPanel } = require('../../src/services/rolePanelService');

const router = Router();

router.get('/', requireAuth, (req, res) => {
  // Corrigido para botClient
  const botGuilds = res.locals.botClient.guilds.cache;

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
  // Corrigido para botClient
  const guild = res.locals.botClient.guilds.cache.get(guildId);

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

router.get('/:guildId/leaderboard', requireAuth, requireGuildAccess, async (req, res) => {
  const { guildId } = req.params;
  // Corrigido para botClient
  const guild = res.locals.botClient.guilds.cache.get(guildId);

  if (!guild) {
    return res.render('error', { message: "Bot isn't in that server." });
  }

  const rawLb = await getLeaderboard(guildId, 25);

  const leaderboard = [];
  for (const entry of rawLb) {
    const member = await guild.members.fetch(entry.userId).catch(() => null);
    const currentLevelXp = getTotalXpForLevel(entry.level);
    const nextLevelXp = getTotalXpForLevel(entry.level + 1);
    const xpIntoLevel = entry.xp - currentLevelXp;
    const xpNeeded = nextLevelXp - currentLevelXp;
    const progress = Math.min(Math.round((xpIntoLevel / xpNeeded) * 100), 100);

    leaderboard.push({
      ...entry,
      displayName: member ? member.displayName : 'Unknown User',
      avatarURL: member ? member.user.displayAvatarURL({ size: 64 }) : null,
      progress,
    });
  }

  res.render('leaderboard', { guild, leaderboard });
});

router.get('/:guildId/rolepanels', requireAuth, requireGuildAccess, async (req, res) => {
  const { guildId } = req.params;
  // Corrigido para botClient
  const guild = res.locals.botClient.guilds.cache.get(guildId);

  if (!guild) {
    return res.render('error', { message: "Bot isn't in that server." });
  }

  const panels = await getPanels(guildId);
  res.render('rolepanels-list', { guild, panels });
});

router.get('/:guildId/rolepanels/new', requireAuth, requireGuildAccess, async (req, res) => {
  const { guildId } = req.params;
  // Corrigido para botClient
  const guild = res.locals.botClient.guilds.cache.get(guildId);

  if (!guild) {
    return res.render('error', { message: "Bot isn't in that server." });
  }

  const textChannels = guild.channels.cache
    .filter((c) => c.type === 0)
    .map((c) => ({ id: c.id, name: c.name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const roles = guild.roles.cache
    .filter((r) => r.id !== guild.id && !r.managed)
    .map((r) => ({ id: r.id, name: r.name, color: r.hexColor }))
    .sort((a, b) => b.position - a.position);

  res.render('rolepanel-editor', {
    guild,
    panel: null,
    textChannels,
    roles,
    isNew: true,
    success: false,
    sent: false,
    error: null,
  });
});

router.get('/:guildId/rolepanels/:panelId', requireAuth, requireGuildAccess, async (req, res) => {
  const { guildId, panelId } = req.params;
  // Corrigido para botClient
  const guild = res.locals.botClient.guilds.cache.get(guildId);

  if (!guild) {
    return res.render('error', { message: "Bot isn't in that server." });
  }

  const panel = await getPanel(panelId);
  if (!panel) {
    return res.render('error', { message: 'Panel not found.' });
  }

  const textChannels = guild.channels.cache
    .filter((c) => c.type === 0)
    .map((c) => ({ id: c.id, name: c.name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const roles = guild.roles.cache
    .filter((r) => r.id !== guild.id && !r.managed)
    .map((r) => ({ id: r.id, name: r.name, color: r.hexColor }))
    .sort((a, b) => b.position - a.position);

  res.render('rolepanel-editor', {
    guild,
    panel,
    textChannels,
    roles,
    isNew: false,
    success: req.query.saved === '1' || req.query.created === '1',
    sent: req.query.sent === '1',
    error: req.query.error || null,
  });
});

module.exports = router;