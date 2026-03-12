const UserProfile = require('../models/UserProfile');

// XP necessário para cada nível: Level 1 = 100, Level 2 = 255, Level 3 = 475...
function xpForLevel(level) {
  return Math.floor(100 * Math.pow(level, 1.5)) || 100;
}

function getTotalXpForLevel(level) {
  let total = 0;
  for (let i = 1; i <= level; i++) {
    total += xpForLevel(i);
  }
  return total;
}

async function addXp(userId, guildId) {
  let profile = await UserProfile.findOne({ userId, guildId });

  if (!profile) {
    profile = await UserProfile.create({ userId, guildId });
  }

  // Cooldown de 60 segundos pra evitar spam
  const now = new Date();
  if (profile.lastXpAt && (now - profile.lastXpAt) < 60000) {
    return { profile, leveledUp: false };
  }

  // XP aleatório entre 15 e 40
  const gained = Math.floor(Math.random() * 26) + 15;
  profile.xp += gained;
  profile.totalMessages += 1;
  profile.lastXpAt = now;

  // Checa se subiu de nível
  let leveledUp = false;
  const xpNeeded = getTotalXpForLevel(profile.level + 1);

  if (profile.xp >= xpNeeded) {
    profile.level += 1;
    leveledUp = true;
  }

  await profile.save();
  return { profile, leveledUp };
}

async function getProfile(userId, guildId) {
  let profile = await UserProfile.findOne({ userId, guildId });
  if (!profile) {
    profile = await UserProfile.create({ userId, guildId });
  }
  return profile;
}

async function getLeaderboard(guildId, limit = 10) {
  return UserProfile.find({ guildId })
    .sort({ level: -1, xp: -1 })
    .limit(limit)
    .lean();
}

async function getRank(userId, guildId) {
  const profile = await getProfile(userId, guildId);
  const above = await UserProfile.countDocuments({
    guildId,
    $or: [
      { level: { $gt: profile.level } },
      { level: profile.level, xp: { $gt: profile.xp } }
    ]
  });
  return above + 1;
}

module.exports = { addXp, getProfile, getLeaderboard, getRank, xpForLevel, getTotalXpForLevel };