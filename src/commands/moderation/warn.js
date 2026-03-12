const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { addWarning, logModAction } = require('../../services/moderationService');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a member')
    .addUserOption((opt) =>
      opt.setName('user').setDescription('Who to warn').setRequired(true)
    )
    .addStringOption((opt) =>
      opt.setName('reason').setDescription('Reason').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  permissions: ['ModerateMembers'],

  async execute(interaction) {
    const target = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason');

    if (target.bot) {
      return interaction.reply({ embeds: [errorEmbed("Can't warn a bot.")], ephemeral: true });
    }

    if (target.id === interaction.user.id) {
      return interaction.reply({ embeds: [errorEmbed("Can't warn yourself.")], ephemeral: true });
    }

    const warning = await addWarning({
      guildId: interaction.guild.id,
      userId: target.id,
      moderatorId: interaction.user.id,
      reason,
    });

    await interaction.reply({
      embeds: [
        successEmbed(`**${target.username}** has been warned.`)
          .addFields(
            { name: 'Reason', value: reason },
            { name: 'Warning ID', value: `\`${warning._id}\``, inline: true }
          ),
      ],
    });

    await logModAction(interaction.guild, {
      action: 'Warn',
      moderator: interaction.user,
      target,
      reason,
    });
  },
};
