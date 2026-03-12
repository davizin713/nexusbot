const { SlashCommandBuilder, EmbedBuilder, ChannelType } = require('discord.js');
const { colors } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Get info about this server'),

  async execute(interaction) {
    const guild = interaction.guild;

    const textChannels = guild.channels.cache.filter(
      (c) => c.type === ChannelType.GuildText
    ).size;
    const voiceChannels = guild.channels.cache.filter(
      (c) => c.type === ChannelType.GuildVoice
    ).size;

    const embed = new EmbedBuilder()
      .setColor(colors.primary)
      .setTitle(guild.name)
      .setThumbnail(guild.iconURL({ size: 256 }))
      .addFields(
        { name: 'Owner', value: `<@${guild.ownerId}>`, inline: true },
        { name: 'Members', value: `${guild.memberCount}`, inline: true },
        { name: 'Roles', value: `${guild.roles.cache.size}`, inline: true },
        {
          name: 'Channels',
          value: `${textChannels} text, ${voiceChannels} voice`,
          inline: true,
        },
        {
          name: 'Created',
          value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`,
          inline: true,
        },
        {
          name: 'Boost level',
          value: `Level ${guild.premiumTier} (${guild.premiumSubscriptionCount} boosts)`,
          inline: true,
        }
      )
      .setFooter({ text: `ID: ${guild.id}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
