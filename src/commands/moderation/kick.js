const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModAction } = require('../../services/moderationService');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a member from the server')
    .addUserOption((opt) =>
      opt.setName('user').setDescription('Who to kick').setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName('reason').setDescription('Reason for the kick')
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  permissions: ['KickMembers'],

  async execute(interaction) {
    const target = interaction.options.getMember('user');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!target) {
      return interaction.reply({ embeds: [errorEmbed("Can't find that user.")], ephemeral: true });
    }

    if (!target.kickable) {
      return interaction.reply({
        embeds: [errorEmbed("I can't kick this user.")],
        ephemeral: true,
      });
    }

    await target.kick(reason);

    await interaction.reply({
      embeds: [
        successEmbed(`**${target.user.username}** has been kicked.`)
          .addFields({ name: 'Reason', value: reason }),
      ],
    });

    await logModAction(interaction.guild, {
      action: 'Kick',
      moderator: interaction.user,
      target: target.user,
      reason,
    });
  },
};
