const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

function loadCommands(client) {
  const commandsPath = path.join(__dirname, '..', 'commands');
  const categories = fs.readdirSync(commandsPath);

  let count = 0;

  for (const category of categories) {
    const categoryPath = path.join(commandsPath, category);
    if (!fs.statSync(categoryPath).isDirectory()) continue;

    const commandFiles = fs.readdirSync(categoryPath).filter((f) => f.endsWith('.js'));

    for (const file of commandFiles) {
      const command = require(path.join(categoryPath, file));

      if (!command.data || !command.execute) {
        logger.warn(`Skipping ${file} - missing data or execute`);
        continue;
      }

      client.commands.set(command.data.name, command);
      count++;
    }
  }

  logger.info(`Loaded ${count} commands`);
}

module.exports = { loadCommands };
