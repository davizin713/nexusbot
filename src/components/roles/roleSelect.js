const { errorEmbed, successEmbed } = require('../../utils/embeds');

module.exports = {
  id: 'role-select',

  async execute(interaction) {
    const roleId = interaction.values[0];
    const role = interaction.guild.roles.cache.get(roleId);

    if (!role) {
      return interaction.reply({
        embeds: [errorEmbed("That role doesn't exist anymore.")],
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
          embeds: [successEmbed(`Gave you the **${role.name}** role!`)],
          ephemeral: true,
        });
      }
    } catch {
      await interaction.reply({
        embeds: [errorEmbed("I couldn't modify your roles. Check my permissions.")],
        ephemeral: true,
      });
    }
  },
};
