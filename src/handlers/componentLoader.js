const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

function loadComponents(client) {
  const componentsPath = path.join(__dirname, '..', 'components');
  if (!fs.existsSync(componentsPath)) return;

  const folders = fs.readdirSync(componentsPath);
  let count = 0;

  for (const folder of folders) {
    const folderPath = path.join(componentsPath, folder);
    if (!fs.statSync(folderPath).isDirectory()) continue;

    const files = fs.readdirSync(folderPath).filter((f) => f.endsWith('.js'));

    for (const file of files) {
      const component = require(path.join(folderPath, file));
      if (!component.id || !component.execute) {
        logger.warn(`Skipping component ${file} - missing id or execute`);
        continue;
      }

      client.components.set(component.id, component);
      count++;
    }
  }

  logger.info(`Loaded ${count} components`);
}

module.exports = { loadComponents };
