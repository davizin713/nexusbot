const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const mongoose = require('mongoose');
const logger = require('./utils/logger');
const { loadCommands } = require('./handlers/commandLoader');
const { loadEvents } = require('./handlers/eventLoader');
const { loadComponents } = require('./handlers/componentLoader');

async function startBot() {
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.GuildModeration,
    ],
    partials: [Partials.Channel, Partials.GuildMember],
  });

  client.commands = new Collection();
  client.cooldowns = new Collection();
  client.components = new Collection();

  await mongoose.connect(process.env.MONGO_URI);
  logger.success('Connected to MongoDB');

  loadCommands(client);
  loadComponents(client);
  loadEvents(client);

  await client.login(process.env.BOT_TOKEN);

  return client;
}

module.exports = { startBot };
