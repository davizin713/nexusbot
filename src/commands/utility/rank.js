const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const { getProfile, getRank } = require('../../services/levelService');
const { generateRankCard } = require('../../utils/rankCard');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rank')
    .setDescription('See your level and XP rank card')
    .addUserOption((opt) =>
      opt.setName('user').setDescription('Check another user').setRequired(false)
    ),

  cooldown: 10,

  async execute(interaction) {
    await interaction.deferReply();

    const targetUser = interaction.options.getUser('user') || interaction.user;
    const member = await interaction.guild.members.fetch(targetUser.id).catch(() => null);

    if (!member) {
      return interaction.editReply({ content: "Can't find that user in this server." });
    }

    const profile = await getProfile(targetUser.id, interaction.guild.id);
    const rank = await getRank(targetUser.id, interaction.guild.id);

    const cardBuffer = await generateRankCard(member, profile, rank);

    const attachment = new AttachmentBuilder(cardBuffer, { name: 'rank.png' });

    await interaction.editReply({ files: [attachment] });
  },
};