const {
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  PermissionFlagsBits,
} = require('discord.js');
const { emojis } = require('../../config/constants');
const { successEmbed } = require('../../utils/embeds');
const { getConfig } = require('../../services/guildConfigService');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ticket-panel')
    .setDescription('Send the custom ticket panel to this channel')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  permissions: ['ManageGuild'],

  async execute(interaction) {
    const config = await getConfig(interaction.guild.id);

    // Valores configurados ou Padrão (Fallback)
    const embedTitle = config?.ticketPanelTitle || `${emojis.ticket} Support Tickets`;
    const embedDesc = config?.ticketPanelMessage || 'Need help or have a question? Open a ticket and our team will get back to you.\n\nClick the button below to get started.';
    const embedColor = config?.ticketPanelColor || '#5865f2';
    const btnText = config?.ticketButtonText || 'Open a Ticket';
    const btnColorStr = config?.ticketButtonColor || 'Primary';

    // Mapeando a cor do botão string para a cor do Discord
    const btnStyles = {
      'Primary': ButtonStyle.Primary,     // Azul/Roxo
      'Success': ButtonStyle.Success,     // Verde
      'Danger': ButtonStyle.Danger,       // Vermelho
      'Secondary': ButtonStyle.Secondary  // Cinza
    };

    const embed = new EmbedBuilder()
      .setColor(embedColor)
      .setTitle(embedTitle)
      .setDescription(embedDesc)
      .setFooter({ text: 'NexusBot Tickets' });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('open-ticket')
        .setLabel(btnText)
        .setStyle(btnStyles[btnColorStr] || ButtonStyle.Primary)
        .setEmoji(emojis.ticket)
    );

    await interaction.channel.send({ embeds: [embed], components: [row] });
    await interaction.reply({
      embeds: [successEmbed('Ticket panel sent!')],
      ephemeral: true,
    });
  },
};