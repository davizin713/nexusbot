const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { colors } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roleinfo')
    .setDescription('Get info about a role')
    .addRoleOption((opt) =>
      opt.setName('role').setDescription('The role').setRequired(true)
    ),

  async execute(interaction) {
    const role = interaction.options.getRole('role');

    const perms = role.permissions.toArray();
    const permDisplay = perms.length > 10
      ? perms.slice(0, 10).join(', ') + ` (+${perms.length - 10} more)`
      : perms.join(', ') || 'None';

    const embed = new EmbedBuilder()
      .setColor(role.hexColor === '#000000' ? colors.primary : role.hexColor)
      .setTitle(role.name)
      .addFields(
        { name: 'ID', value: role.id, inline: true },
        { name: 'Color', value: role.hexColor, inline: true },
        { name: 'Members', value: `${role.members.size}`, inline: true },
        { name: 'Hoisted', value: role.hoist ? 'Yes' : 'No', inline: true },
        { name: 'Mentionable', value: role.mentionable ? 'Yes' : 'No', inline: true },
        { name: 'Position', value: `${role.position}`, inline: true },
        { name: 'Permissions', value: permDisplay },
        {
          name: 'Created',
          value: `<t:${Math.floor(role.createdTimestamp / 1000)}:R>`,
        }
      );

    await interaction.reply({ embeds: [embed] });
  },
};
