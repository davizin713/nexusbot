const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { updateConfig } = require('../../services/guildConfigService');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('setup-autorole')
    .setDescription('Set a role to give new members automatically')
    .addRoleOption((opt) =>
      opt.setName('role').setDescription('The role to assign').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  permissions: ['ManageGuild'],

  async execute(interaction) {
    const role = interaction.options.getRole('role');

    if (role.position >= interaction.guild.members.me.roles.highest.position) {
      return interaction.reply({
        embeds: [errorEmbed("That role is higher than my highest role. I won't be able to assign it.")],
        ephemeral: true,
      });
    }

    await updateConfig(interaction.guild.id, { autoroleId: role.id });

    await interaction.reply({
      embeds: [successEmbed(`New members will now receive ${role}.`)],
      ephemeral: true,
    });
  },
};
