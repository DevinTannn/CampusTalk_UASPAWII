const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  npm: { type: String },
  nidn: { type: String },
  role: { type: String, enum: ['mahasiswa', 'dosen', 'alumni'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema, 'users');