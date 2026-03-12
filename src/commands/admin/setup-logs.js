const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { updateConfig } = require('../../services/guildConfigService');
const { successEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup-logs')
    .setDescription('Set the mod log channel')
    .addChannelOption((opt) =>
      opt
        .setName('channel')
        .setDescription('The channel for mod logs')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  permissions: ['ManageGuild'],

  async execute(interaction) {
    const channel = interaction.options.getChannel('channel');
    await updateConfig(interaction.guild.id, { logChannelId: channel.id });

    await interaction.reply({
      embeds: [successEmbed(`Mod logs will be sent to ${channel}.`)],
      ephemeral: true,
    });
  },
};
