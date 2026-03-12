const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Delete messages in bulk')
    .addIntegerOption((opt) =>
      opt
        .setName('amount')
        .setDescription('Number of messages to delete (1-100)')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    )
    .addUserOption((opt) =>
      opt.setName('from').setDescription('Only delete messages from this user')
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  permissions: ['ManageMessages'],
  cooldown: 5,

  async execute(interaction) {
    const amount = interaction.options.getInteger('amount');
    const targetUser = interaction.options.getUser('from');

    await interaction.deferReply({ ephemeral: true });

    let messages = await interaction.channel.messages.fetch({ limit: amount });

    if (targetUser) {
      messages = messages.filter((m) => m.author.id === targetUser.id);
    }

    const deletable = messages.filter(
      (m) => Date.now() - m.createdTimestamp < 14 * 24 * 60 * 60 * 1000
    );

    if (deletable.size === 0) {
      return interaction.editReply({
        embeds: [errorEmbed('No deletable messages found. Messages older than 14 days cannot be bulk-deleted.')],
      });
    }

    const deleted = await interaction.channel.bulkDelete(deletable, true);

    await interaction.editReply({
      embeds: [successEmbed(`Deleted **${deleted.size}** message(s).`)],
    });
  },
};
