const mongoose = require('mongoose');

const channelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  kelas: { type: String, required: true },
  dosenId: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Channel', channelSchema, 'channels');