const RolePanel = require('../../models/RolePanel');
const { successEmbed, errorEmbed } = require('../../utils/embeds');

module.exports = {
  id: 'rolepanel-',

  async execute(interaction) {
    const customId = interaction.customId;

    // Botão: rolepanel-btn-{panelId}-{roleId}
    if (customId.startsWith('rolepanel-btn-')) {
      const parts = customId.replace('rolepanel-btn-', '').split('-');
      const roleId = parts.pop();
      const panelId = parts.join('-');

      await handleRoleToggle(interaction, panelId, roleId);
      return;
    }

    // Dropdown: rolepanel-select-{panelId}
    if (customId.startsWith('rolepanel-select-')) {
      const panelId = customId.replace('rolepanel-select-', '');
      const roleId = interaction.values[0];

      if (!roleId) {
        return interaction.reply({
          embeds: [errorEmbed('No role selected.')],
          ephemeral: true,
        });
      }

      await handleRoleToggle(interaction, panelId, roleId);
      return;
    }
  },
};

async function handleRoleToggle(interaction, panelId, roleId) {
  const panel = await RolePanel.findById(panelId);
  if (!panel) {
    return interaction.reply({
      embeds: [errorEmbed('This role panel no longer exists.')],
      ephemeral: true,
    });
  }

  const role = interaction.guild.roles.cache.get(roleId);
  if (!role) {
    return interaction.reply({
      embeds: [errorEmbed('That role no longer exists in this server.')],
      ephemeral: true,
    });
  }

  const member = interaction.member;

  try {
    if (member.roles.cache.has(roleId)) {
      await member.roles.remove(role);
      await interaction.reply({
        embeds: [successEmbed(`Removed **${role.name}** from you.`)],
        ephemeral: true,
      });
    } else {
      await member.roles.add(role);
      await interaction.reply({
        embeds: [successEmbed(`You now have the **${role.name}** role!`)],
        ephemeral: true,
      });
    }
  } catch {
    await interaction.reply({
      embeds: [errorEmbed("I can't manage that role. It might be higher than my own role.")],
      ephemeral: true,
    });
  }
}