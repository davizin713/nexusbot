const { Schema, model } = require('mongoose');

const userProfileSchema = new Schema({
  userId: { type: String, required: true, index: true },
  guildId: { type: String, required: true, index: true },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 0 },
  totalMessages: { type: Number, default: 0 },
  lastXpAt: { type: Date, default: null },
}, {
  timestamps: true,
});

userProfileSchema.index({ guildId: 1, xp: -1 });
userProfileSchema.index({ userId: 1, guildId: 1 }, { unique: true });

module.exports = model('UserProfile', userProfileSchema);