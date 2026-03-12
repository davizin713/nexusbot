const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder,
} = require('discord.js');
const RolePanel = require('../models/RolePanel');

async function getPanels(guildId) {
  return RolePanel.find({ guildId }).sort({ createdAt: -1 }).lean();
}

async function getPanel(panelId) {
  return RolePanel.findById(panelId);
}

async function createPanel(guildId, data) {
  return RolePanel.create({ guildId, ...data });
}

async function updatePanel(panelId, data) {
  return RolePanel.findByIdAndUpdate(panelId, { $set: data }, { new: true });
}

async function deletePanel(panelId) {
  return RolePanel.findByIdAndDelete(panelId);
}

function buildPanelMessage(panel) {
  const embed = new EmbedBuilder()
    .setTitle(panel.title)
    .setDescription(panel.description)
    .setColor(panel.color || '#5865f2')
    .setFooter({ text: 'NexusBot • Role Selection' });

  const components = [];

  if (panel.mode === 'dropdown') {
    if (panel.options.length > 0) {
      const menu = new StringSelectMenuBuilder()
        .setCustomId(`rolepanel-select-${panel._id}`)
        .setPlaceholder('Choose a role...')
        .setMinValues(0)
        .setMaxValues(1);

      panel.options.forEach((opt) => {
        const option = {
          label: opt.label,
          value: opt.roleId,
        };
        if (opt.emoji) option.emoji = opt.emoji;
        menu.addOptions(option);
      });

      components.push(new ActionRowBuilder().addComponents(menu));
    }
  } else {
    // buttons mode — max 5 per row
    const rows = [];
    let currentRow = new ActionRowBuilder();
    let count = 0;

    panel.options.forEach((opt) => {
      if (count >= 5) {
        rows.push(currentRow);
        currentRow = new ActionRowBuilder();
        count = 0;
      }

      const btn = new ButtonBuilder()
        .setCustomId(`rolepanel-btn-${panel._id}-${opt.roleId}`)
        .setLabel(opt.label)
        .setStyle(ButtonStyle.Secondary);

      if (opt.emoji) btn.setEmoji(opt.emoji);

      currentRow.addComponents(btn);
      count++;
    });

    if (count > 0) rows.push(currentRow);
    components.push(...rows);
  }

  return { embeds: [embed], components };
}

async function sendPanel(client, panel) {
  const guild = client.guilds.cache.get(panel.guildId);
  if (!guild) throw new Error('Guild not found');

  const channel = guild.channels.cache.get(panel.channelId);
  if (!channel) throw new Error('Channel not found');

  const messagePayload = buildPanelMessage(panel);

  // se ja tem mensagem antiga, tenta deletar
  if (panel.messageId) {
    try {
      const oldMsg = await channel.messages.fetch(panel.messageId);
      await oldMsg.delete();
    } catch {
      // mensagem ja foi deletada, tudo bem
    }
  }

  const sent = await channel.send(messagePayload);

  panel.messageId = sent.id;
  panel.active = true;
  await panel.save();

  return sent;
}

module.exports = {
  getPanels,
  getPanel,
  createPanel,
  updatePanel,
  deletePanel,
  buildPanelMessage,
  sendPanel,
};