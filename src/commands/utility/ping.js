const { SlashCommandBuilder } = require('discord.js');
const { infoEmbed } = require('../../utils/embeds');
const { emojis } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check bot latency'),

  async execute(interaction, client) {
    const sent = await interaction.reply({
      embeds: [infoEmbed('Pinging...')],
      fetchReply: true,
    });

    const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;
    const ws = client.ws.ping;

    await interaction.editReply({
      embeds: [
        infoEmbed(
          `${emojis.ping} **Roundtrip:** ${roundtrip}ms\n` +
          `${emojis.ping} **WebSocket:** ${ws}ms`
        ).setTitle('Pong!'),
      ],
    });
  },
};
