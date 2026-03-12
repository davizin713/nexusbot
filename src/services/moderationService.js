const { EmbedBuilder } = require('discord.js');
const Warning = require('../models/Warning');
const { getConfig } = require('./guildConfigService');
const { colors, emojis } = require('../config/constants');

async function addWarning({ guildId, userId, moderatorId, reason }) {
  return Warning.create({ guildId, userId, moderatorId, reason });
}

async function logModAction(guild, { action, moderator, target, reason }) {
  const config = await getConfig(guild.id);
  if (!config || !config.logChannelId) return;

  const channel = guild.channels.cache.get(config.logChannelId);
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor(action === 'Warn' ? colors.warning : colors.error)
    .setTitle(`${emojis.mod} ${action}`)
    .addFields(
      { name: 'User', value: `${target.tag} (${target.id})`, inline: true },
      { name: 'Moderator', value: `${moderator.tag}`, inline: true },
      { name: 'Reason', value: reason }
    )
    .setTimestamp()
    .setFooter({ text: `User ID: ${target.id}` });

  try {
    await channel.send({ embeds: [embed] });
  } catch {
    // log channel might be deleted
  }
}

module.exports = { addWarning, logModAction };
