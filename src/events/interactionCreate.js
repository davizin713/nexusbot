const logger = require('../utils/logger');
const { checkCooldown } = require('../utils/cooldown');
const { checkPermissions } = require('../utils/permissions');
const { errorEmbed } = require('../utils/embeds');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction, client) {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;

      if (command.permissions) {
        const missing = checkPermissions(interaction.member, command.permissions);
        if (missing) {
          return interaction.reply({
            embeds: [errorEmbed(`You need the **${missing}** permission to use this.`)],
            ephemeral: true,
          });
        }
      }

      const cooldownLeft = checkCooldown(client, interaction, command);
      if (cooldownLeft) {
        return interaction.reply({
          embeds: [errorEmbed(`Slow down! Try again <t:${cooldownLeft}:R>.`)],
          ephemeral: true,
        });
      }

      try {
        await command.execute(interaction, client);
      } catch (err) {
        logger.error(`Error in /${interaction.commandName}:`, err);
        const reply = {
          embeds: [errorEmbed('Something went wrong running that command.')],
          ephemeral: true,
        };
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(reply);
        } else {
          await interaction.reply(reply);
        }
      }
      return;
    }

    if (interaction.isButton() || interaction.isStringSelectMenu() || interaction.isModalSubmit()) {
      const customId = interaction.customId;

      let component = client.components.get(customId);

      if (!component) {
        for (const [key, comp] of client.components) {
          if (customId.startsWith(key)) {
            component = comp;
            break;
          }
        }
      }

      if (!component) return;

      try {
        await component.execute(interaction, client);
      } catch (err) {
        logger.error(`Error in component ${customId}:`, err);
        const reply = {
          embeds: [errorEmbed('Something went wrong with that interaction.')],
          ephemeral: true,
        };
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(reply);
        } else {
          await interaction.reply(reply);
        }
      }
    }
  },
};
