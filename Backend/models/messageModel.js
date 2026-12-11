const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  userId: { type: Number, required: true },
  channelId: { type: Number, default: null },
  groupId: { type: Number, default: null },
  isi: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Message', messageSchema, 'messages');