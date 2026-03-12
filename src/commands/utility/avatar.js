const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { colors } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription("Get a user's avatar")
    .addUserOption((opt) =>
      opt.setName('user').setDescription('The user').setRequired(false)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const avatarURL = user.displayAvatarURL({ size: 4096, dynamic: true });

    const embed = new EmbedBuilder()
      .setColor(colors.primary)
      .setAuthor({ name: user.username, iconURL: avatarURL })
      .setImage(avatarURL)
      .setFooter({ text: `Requested by ${interaction.user.username}` });

    await interaction.reply({ embeds: [embed] });
  },
};
