const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { updateConfig } = require('../../services/guildConfigService');
const { successEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup-welcome')
    .setDescription('Configure the welcome system')
    .addChannelOption((opt) =>
      opt
        .setName('channel')
        .setDescription('Channel for welcome messages')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    )
    .addStringOption((opt) =>
      opt
        .setName('message')
        .setDescription('Welcome message. Use {user}, {username}, {server}, {memberCount}')
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  permissions: ['ManageGuild'],

  async execute(interaction) {
    const channel = interaction.options.getChannel('channel');
    const message = interaction.options.getString('message');

    const update = { welcomeChannelId: channel.id };
    if (message) update.welcomeMessage = message;

    await updateConfig(interaction.guild.id, update);

    await interaction.reply({
      embeds: [
        successEmbed(`Welcome messages will be sent to ${channel}.${message ? '\nCustom message saved.' : ''}`)
      ],
      ephemeral: true,
    });
  },
};
