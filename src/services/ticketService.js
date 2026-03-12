const {
  ChannelType,
  PermissionFlagsBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');
const Ticket = require('../models/Ticket');
const { getConfig } = require('./guildConfigService');
const { generateTranscript } = require('../utils/transcript');
const { colors, emojis } = require('../config/constants');

async function createTicket(interaction, topic) {
  const config = await getConfig(interaction.guild.id);

  if (!config || !config.ticketCategoryId || !config.staffRoleId) {
    throw new Error('NOT_CONFIGURED');
  }

  const existing = await Ticket.findOne({
    guildId: interaction.guild.id,
    userId: interaction.user.id,
    status: 'open',
  });

  if (existing) {
    throw new Error('TICKET_EXISTS');
  }

  const channel = await interaction.guild.channels.create({
    name: `ticket-${interaction.user.username}`.slice(0, 100).toLowerCase(),
    type: ChannelType.GuildText,
    parent: config.ticketCategoryId,
    permissionOverwrites: [
      {
        id: interaction.guild.id,
        deny: [PermissionFlagsBits.ViewChannel],
      },
      {
        id: interaction.user.id,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.AttachFiles,
          PermissionFlagsBits.ReadMessageHistory,
        ],
      },
      {
        id: config.staffRoleId,
        allow: [
          PermissionFlagsBits.ViewChannel,
          PermissionFlagsBits.SendMessages,
          PermissionFlagsBits.ManageMessages,
        ],
      },
    ],
  });

  await Ticket.create({
    guildId: interaction.guild.id,
    channelId: channel.id,
    userId: interaction.user.id,
    topic,
  });

  const embed = new EmbedBuilder()
    .setColor(colors.primary)
    .setTitle(`${emojis.ticket} New Ticket`)
    .setDescription(
      `Hey ${interaction.user}, thanks for reaching out!\n` +
      `A staff member will be with you shortly.\n\n` +
      `**Topic:** ${topic}`
    )
    .setTimestamp();

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('close-ticket')
      .setLabel('Close Ticket')
      .setStyle(ButtonStyle.Danger)
      .setEmoji('\uD83D\uDD12')
  );

  await channel.send({
    content: `<@&${config.staffRoleId}>`,
    embeds: [embed],
    components: [row],
  });

  return channel;
}

async function closeTicket(channel, closedByUser) {
  const ticket = await Ticket.findOne({ channelId: channel.id, status: 'open' });

  let transcriptPath = null;
  if (ticket) {
    transcriptPath = await generateTranscript(channel, ticket);

    ticket.status = 'closed';
    ticket.closedBy = closedByUser.id;
    ticket.transcriptPath = transcriptPath;
    await ticket.save();
  }

  return transcriptPath;
}

module.exports = { createTicket, closeTicket };
