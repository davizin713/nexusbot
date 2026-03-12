const logger = require('../utils/logger');

module.exports = {
  name: 'guildCreate',
  execute(guild) {
    logger.info(`Joined guild: ${guild.name} (${guild.id}) - ${guild.memberCount} members`);
  },
};
