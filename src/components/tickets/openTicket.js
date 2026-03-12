const {
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
} = require('discord.js');

module.exports = {
  id: 'open-ticket',

  async execute(interaction) {
    const modal = new ModalBuilder()
      .setCustomId('ticket-modal')
      .setTitle('Open a Ticket');

    const topicInput = new TextInputBuilder()
      .setCustomId('ticket-topic')
      .setLabel('What do you need help with?')
      .setPlaceholder('Briefly describe your issue...')
      .setStyle(TextInputStyle.Paragraph)
      .setMaxLength(1000)
      .setRequired(true);

    modal.addComponents(new ActionRowBuilder().addComponents(topicInput));

    await interaction.showModal(modal);
  },
};
