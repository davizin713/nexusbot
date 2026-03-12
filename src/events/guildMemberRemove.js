const { getConfig } = require('../services/guildConfigService');
const { EmbedBuilder } = require('discord.js');
const { colors } = require('../config/constants');

module.exports = {
  name: 'guildMemberRemove',
  async execute(member) {
    const config = await getConfig(member.guild.id);
    if (!config || !config.logChannelId) return;

    const channel = member.guild.channels.cache.get(config.logChannelId);
    if (!channel) return;

    const embed = new EmbedBuilder()
      .setColor(colors.warning)
      .setAuthor({
        name: `${member.user.username} left`,
        iconURL: member.user.displayAvatarURL(),
      })
      .addFields(
        { name: 'Account created', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true },
        { name: 'Members now', value: `${member.guild.memberCount}`, inline: true }
      )
      .setTimestamp();

    try {
      await channel.send({ embeds: [embed] });
    } catch {
      // channel might be gone
    }
  },
};
