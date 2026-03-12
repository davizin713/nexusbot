const { getConfig } = require('../services/guildConfigService');
const { successEmbed } = require('../utils/embeds');
const logger = require('../utils/logger');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    const config = await getConfig(member.guild.id);
    if (!config) return;

    if (config.autoroleId) {
      try {
        const role = member.guild.roles.cache.get(config.autoroleId);
        if (role) await member.roles.add(role);
      } catch (err) {
        logger.warn(`Failed to assign autorole in ${member.guild.name}: ${err.message}`);
      }
    }

    if (config.welcomeChannelId) {
      const channel = member.guild.channels.cache.get(config.welcomeChannelId);
      if (!channel) return;

      const message =
        config.welcomeMessage || 'Welcome to **{server}**, {user}!';

      const formatted = message
        .replace(/{user}/g, member.toString())
        .replace(/{username}/g, member.user.username)
        .replace(/{server}/g, member.guild.name)
        .replace(/{memberCount}/g, member.guild.memberCount);

      try {
        await channel.send({
          embeds: [
            successEmbed(formatted).setThumbnail(
              member.user.displayAvatarURL({ size: 256 })
            ),
          ],
        });
      } catch (err) {
        logger.warn(`Failed to send welcome in ${member.guild.name}: ${err.message}`);
      }
    }
  },
};
