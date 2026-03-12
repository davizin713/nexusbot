const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const Warning = require('../../models/Warning');
const { colors } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warnings')
    .setDescription("View a user's warnings")
    .addUserOption((opt) =>
      opt.setName('user').setDescription('The user to check').setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  permissions: ['ModerateMembers'],

  async execute(interaction) {
    const target = interaction.options.getUser('user');

    const warns = await Warning.find({
      guildId: interaction.guild.id,
      userId: target.id,
    }).sort({ createdAt: -1 }).limit(25);

    if (!warns.length) {
      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.info)
            .setDescription(`**${target.username}** has no warnings. Clean record!`),
        ],
        ephemeral: true,
      });
    }

    const list = warns.map((w, i) => {
      const timestamp = Math.floor(w.createdAt.getTime() / 1000);
      return `**${i + 1}.** ${w.reason}\n   <t:${timestamp}:R> by <@${w.moderatorId}>`;
    });

    const embed = new EmbedBuilder()
      .setColor(colors.warning)
      .setTitle(`Warnings for ${target.username}`)
      .setDescription(list.join('\n\n'))
      .setFooter({ text: `${warns.length} warning(s) total` })
      .setThumbnail(target.displayAvatarURL());

    await interaction.reply({ embeds: [embed] });
  },
};
