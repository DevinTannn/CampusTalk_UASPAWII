const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true, maxlength: 100 },
  deskripsi: { type: String, trim: true, default: '', maxlength: 500 },
  pembuatId: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Group', groupSchema, 'groups');