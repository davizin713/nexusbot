const { addXp } = require('../services/levelService');
const { getConfig } = require('../services/guildConfigService');
const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'messageCreate',
  async execute(message) {
    if (message.author.bot || !message.guild) return;

    const { profile, leveledUp } = await addXp(message.author.id, message.guild.id);

    if (leveledUp) {
      const config = await getConfig(message.guild.id);

      const embed = new EmbedBuilder()
        .setColor(0x5865f2)
        .setDescription(`🎉 **${message.author.displayName}** just reached **Level ${profile.level}**!`);

      try {
        // se tiver canal de log configurado, manda la, senao manda no mesmo canal
        const channelId = config?.logChannelId || message.channel.id;
        const channel = message.guild.channels.cache.get(channelId) || message.channel;
        await channel.send({ embeds: [embed] });
      } catch {
        // sem permissão pra mandar mensagem, ignora
      }
    }
  },
};