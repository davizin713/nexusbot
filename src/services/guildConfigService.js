const GuildConfig = require('../models/GuildConfig');

const cache = new Map();
const CACHE_TTL = 60000 * 5;

async function getConfig(guildId) {
  const cached = cache.get(guildId);
  if (cached && Date.now() - cached._fetchedAt < CACHE_TTL) {
    return cached;
  }

  let config = await GuildConfig.findOne({ guildId });
  if (config) {
    config._fetchedAt = Date.now();
    cache.set(guildId, config);
  }
  return config;
}

async function updateConfig(guildId, data) {
  const config = await GuildConfig.findOneAndUpdate(
    { guildId },
    { $set: data },
    { upsert: true, new: true }
  );

  config._fetchedAt = Date.now();
  cache.set(guildId, config);
  return config;
}

function invalidateCache(guildId) {
  cache.delete(guildId);
}

module.exports = { getConfig, updateConfig, invalidateCache };
