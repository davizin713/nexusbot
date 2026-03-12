require('dotenv').config();

const { startBot } = require('./src/bot');
const { startDashboard } = require('./dashboard/app');
const logger = require('./src/utils/logger');

async function main() {
  try {
    const client = await startBot();
    startDashboard(client);
  } catch (err) {
    logger.error('Failed to start NexusBot:', err);
    process.exit(1);
  }
}

main();
