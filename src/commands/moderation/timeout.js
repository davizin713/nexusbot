const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { logModAction } = require('../../services/moderationService');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

const DURATION_CHOICES = [
  { name: '60 seconds', value: 60 },
  { name: '5 minutes', value: 300 },
  { name: '10 minutes', value: 600 },
  { name: '1 hour', value: 3600 },
  { name: '1 day', value: 86400 },
  { name: '1 week', value: 604800 },
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Timeout a member')
    .addUserOption((opt) =>
      opt.setName('user').setDescription('Who to timeout').setRequired(true)
    )
    .addIntegerOption((opt) =>
      opt
        .setName('duration')
        .setDescription('How long')
        .setRequired(true)
        .addChoices(...DURATION_CHOICES)
    )
    .addStringOption((opt) =>
      opt.setName('reason').setDescription('Reason')
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  permissions: ['ModerateMembers'],

  async execute(interaction) {
    const target = interaction.options.getMember('user');
    const duration = interaction.options.getInteger('duration');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!target) {
      return interaction.reply({ embeds: [errorEmbed("Can't find that user.")], ephemeral: true });
    }

    if (!target.moderatable) {
      return interaction.reply({
        embeds: [errorEmbed("I can't timeout this user.")],
        ephemeral: true,
      });
    }

    await target.timeout(duration * 1000, reason);

    const label = DURATION_CHOICES.find((c) => c.value === duration)?.name || `${duration}s`;

    await interaction.reply({
      embeds: [
        successEmbed(`**${target.user.username}** has been timed out for ${label}.`)
          .addFields({ name: 'Reason', value: reason }),
      ],
    });

    await logModAction(interaction.guild, {
      action: 'Timeout',
      moderator: interaction.user,
      target: target.user,
      reason: `${reason} (${label})`,
    });
  },
};
