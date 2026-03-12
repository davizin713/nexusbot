const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModAction } = require('../../services/moderationService');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a member from the server')
    .addUserOption((opt) =>
      opt.setName('user').setDescription('Who to ban').setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName('reason').setDescription('Reason for the ban')
    )
    .addIntegerOption((opt) =>
      opt
        .setName('delete_days')
        .setDescription('Days of messages to delete (0-7)')
        .setMinValue(0)
        .setMaxValue(7)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  permissions: ['BanMembers'],

  async execute(interaction) {
    const target = interaction.options.getMember('user');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const deleteDays = interaction.options.getInteger('delete_days') || 0;

    if (!target) {
      return interaction.reply({ embeds: [errorEmbed("Can't find that user.")], ephemeral: true });
    }

    if (!target.bannable) {
      return interaction.reply({
        embeds: [errorEmbed("I can't ban this user. They might have a higher role than me.")],
        ephemeral: true,
      });
    }

    if (target.id === interaction.user.id) {
      return interaction.reply({ embeds: [errorEmbed("You can't ban yourself.")], ephemeral: true });
    }

    await target.ban({ deleteMessageSeconds: deleteDays * 86400, reason });

    await interaction.reply({
      embeds: [
        successEmbed(`**${target.user.username}** has been banned.`)
          .addFields({ name: 'Reason', value: reason }),
      ],
    });

    await logModAction(interaction.guild, {
      action: 'Ban',
      moderator: interaction.user,
      target: target.user,
      reason,
    });
  },
};
