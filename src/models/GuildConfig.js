const { Schema, model } = require('mongoose');

const guildConfigSchema = new Schema({
  guildId: { type: String, required: true, unique: true, index: true },
  logChannelId: String,
  welcomeChannelId: String,
  welcomeMessage: String,
  autoroleId: String,
  ticketCategoryId: String,
  staffRoleId: String,
  
  // Customização do Ticket
  ticketPanelTitle: String,
  ticketPanelMessage: String,
  ticketPanelColor: String,
  ticketButtonText: String,
  ticketButtonColor: String,
}, {
  timestamps: true,
});

module.exports = model('GuildConfig', guildConfigSchema);