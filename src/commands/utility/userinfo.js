const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { colors } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Get info about a user')
    .addUserOption((opt) =>
      opt.setName('user').setDescription('The user').setRequired(false)
    ),

  async execute(interaction) {
    const member = interaction.options.getMember('user') || interaction.member;
    const user = member.user;

    const roles = member.roles.cache
      .filter((r) => r.id !== interaction.guild.id)
      .sort((a, b) => b.position - a.position)
      .map((r) => r.toString())
      .slice(0, 20);

    const embed = new EmbedBuilder()
      .setColor(member.displayHexColor === '#000000' ? colors.primary : member.displayHexColor)
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .setAuthor({ name: user.tag, iconURL: user.displayAvatarURL() })
      .addFields(
        { name: 'ID', value: user.id, inline: true },
        { name: 'Nickname', value: member.nickname || 'None', inline: true },
        {
          name: 'Account created',
          value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`,
          inline: true,
        },
        {
          name: 'Joined server',
          value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`,
          inline: true,
        },
        {
          name: `Roles (${roles.length})`,
          value: roles.length ? roles.join(', ') : 'None',
        }
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
