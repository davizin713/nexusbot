const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getLeaderboard } = require('../../services/levelService');
const { colors } = require('../../config/constants');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription('See the top members by XP'),

  cooldown: 15,

  async execute(interaction) {
    await interaction.deferReply();

    const lb = await getLeaderboard(interaction.guild.id, 10);

    if (!lb.length) {
      return interaction.editReply({ content: 'No one has earned XP yet. Start chatting!' });
    }

    const lines = [];
    for (let i = 0; i < lb.length; i++) {
      const entry = lb[i];
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `\`${i + 1}.\``;
      const member = await interaction.guild.members.fetch(entry.userId).catch(() => null);
      const name = member ? member.displayName : `<@${entry.userId}>`;
      lines.push(`${medal} **${name}** — Level ${entry.level} (${entry.xp.toLocaleString()} XP)`);
    }

    const embed = new EmbedBuilder()
      .setColor(colors.primary)
      .setTitle(`🏆 ${interaction.guild.name} Leaderboard`)
      .setDescription(lines.join('\n'))
      .setFooter({ text: `Top ${lb.length} members` })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};