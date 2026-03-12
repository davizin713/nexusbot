const { Schema, model } = require('mongoose');

const userProfileSchema = new Schema({
  userId: { type: String, required: true, unique: true, index: true },
  bio: { type: String, maxlength: 256 },
  reputation: { type: Number, default: 0 },
}, {
  timestamps: true,
});

module.exports = model('UserProfile', userProfileSchema);
