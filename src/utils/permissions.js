const { PermissionsBitField } = require('discord.js');

function checkPermissions(member, perms) {
  if (!Array.isArray(perms)) perms = [perms];

  for (const perm of perms) {
    if (!member.permissions.has(PermissionsBitField.Flags[perm])) {
      const readable = perm.replace(/([A-Z])/g, ' $1').trim();
      return readable;
    }
  }

  return null;
}

module.exports = { checkPermissions };
