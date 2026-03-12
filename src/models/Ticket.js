const { Schema, model } = require('mongoose');

const ticketSchema = new Schema({
  guildId: { type: String, required: true },
  channelId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  topic: String,
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
  closedBy: String,
  transcriptPath: String,
}, {
  timestamps: true,
});

ticketSchema.index({ guildId: 1, userId: 1, status: 1 });

module.exports = model('Ticket', ticketSchema);
