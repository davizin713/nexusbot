const { Collection } = require('discord.js');
const { cooldownDefault } = require('../config/constants');

function checkCooldown(client, interaction, command) {
  const cooldownSeconds = command.cooldown ?? cooldownDefault;

  if (!client.cooldowns.has(command.data.name)) {
    client.cooldowns.set(command.data.name, new Collection());
  }

  const timestamps = client.cooldowns.get(command.data.name);
  const now = Date.now();
  const cooldownMs = cooldownSeconds * 1000;

  if (timestamps.has(interaction.user.id)) {
    const expiresAt = timestamps.get(interaction.user.id) + cooldownMs;

    if (now < expiresAt) {
      return Math.floor(expiresAt / 1000);
    }
  }

  timestamps.set(interaction.user.id, now);
  setTimeout(() => timestamps.delete(interaction.user.id), cooldownMs);

  return null;
}

module.exports = { checkCooldown };
