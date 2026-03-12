const { createTicket } = require('../../services/ticketService');
const { errorEmbed, successEmbed } = require('../../utils/embeds');

module.exports = {
  id: 'ticket-modal',

  async execute(interaction, client) {
    const topic = interaction.fields.getTextInputValue('ticket-topic');

    try {
      const channel = await createTicket(interaction, topic);

      await interaction.reply({
        embeds: [successEmbed(`Your ticket has been created: ${channel}`)],
        ephemeral: true,
      });
    } catch (err) {
      if (err.message === 'TICKET_EXISTS') {
        return interaction.reply({
          embeds: [errorEmbed("You already have an open ticket. Please use that one or close it first.")],
          ephemeral: true,
        });
      }
      if (err.message === 'NOT_CONFIGURED') {
        return interaction.reply({
          embeds: [errorEmbed("The ticket system hasn't been set up yet. Ask an admin to run /setup-tickets.")],
          ephemeral: true,
        });
      }
      throw err;
    }
  },
};
