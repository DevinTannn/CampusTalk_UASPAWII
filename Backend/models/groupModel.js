const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  pembuatId: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Group', groupSchema, 'groups');