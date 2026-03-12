const { Schema, model } = require('mongoose');

const roleOptionSchema = new Schema({
  emoji: { type: String, default: '' },
  label: { type: String, required: true },
  roleId: { type: String, required: true },
}, { _id: false });

const rolePanelSchema = new Schema({
  guildId: { type: String, required: true, index: true },
  channelId: String,
  messageId: String,
  
  // Embed config
  title: { type: String, default: 'Choose Your Roles' },
  description: { type: String, default: 'Click a button or select an option to get a role.' },
  color: { type: String, default: '#5865f2' },
  
  // Display mode
  mode: { type: String, enum: ['buttons', 'dropdown'], default: 'buttons' },
  
  // Role options
  options: [roleOptionSchema],
  
  // Status
  active: { type: Boolean, default: false },
}, {
  timestamps: true,
});

module.exports = model('RolePanel', rolePanelSchema);