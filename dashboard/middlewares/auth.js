function requireAuth(req, res, next) {
  if (req.session?.user) return next();
  res.redirect('/auth/login');
}

function requireGuildAccess(req, res, next) {
  const guilds = req.session?.guilds;
  const guildId = req.params.guildId;

  if (!guilds) return res.redirect('/auth/login');

  const guild = guilds.find((g) => g.id === guildId);

  if (!guild) {
    return res.status(403).render('error', {
      user: req.session.user,
      message: "You don't have access to that server.",
    });
  }

  const hasPermission = (BigInt(guild.permissions) & BigInt(0x20)) === BigInt(0x20);

  if (!hasPermission) {
    return res.status(403).render('error', {
      user: req.session.user,
      message: "You need Manage Server permission to configure this guild.",
    });
  }

  req.guild = guild;
  next();
}

module.exports = { requireAuth, requireGuildAccess };
