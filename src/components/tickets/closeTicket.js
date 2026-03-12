const { closeTicket } = require('../../services/ticketService');
const { successEmbed } = require('../../utils/embeds');

module.exports = {
  id: 'close-ticket',

  async execute(interaction) {
    await interaction.deferReply();

    await closeTicket(interaction.channel, interaction.user);

    await interaction.editReply({
      embeds: [successEmbed('This ticket will be closed in 5 seconds. A transcript has been saved.')],
    });

    setTimeout(() => {
      interaction.channel.delete().catch(() => {});
    }, 5000);
  },
};
