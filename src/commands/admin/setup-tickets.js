const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');
const { updateConfig } = require('../../services/guildConfigService');
const { successEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup-tickets')
    .setDescription('Configure the ticket system')
    .addChannelOption((opt) =>
      opt
        .setName('category')
        .setDescription('Category for new ticket channels')
        .addChannelTypes(ChannelType.GuildCategory)
        .setRequired(true)
    )
    .addRoleOption((opt) =>
      opt.setName('staff-role').setDescription('The support staff role').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  permissions: ['ManageGuild'],

  async execute(interaction) {
    const category = interaction.options.getChannel('category');
    const staffRole = interaction.options.getRole('staff-role');

    await updateConfig(interaction.guild.id, {
      ticketCategoryId: category.id,
      staffRoleId: staffRole.id,
    });

    await interaction.reply({
      embeds: [
        successEmbed(
          `Ticket system configured!\n` +
          `**Category:** ${category.name}\n` +
          `**Staff role:** ${staffRole}`
        ),
      ],
      ephemeral: true,
    });
  },
};
