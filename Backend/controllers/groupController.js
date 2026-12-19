const Group = require("../models/groupModel");

const MAX_LIMIT = 100;

async function getAll(req, res, next) {
  try {
    const filter = {};
    if (req.query.nama) {
      const nama = String(req.query.nama).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.nama = { $regex: nama, $options: 'i' };
    }
    if (req.query.pembuatId) {
      filter.pembuatId = req.query.pembuatId;
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, MAX_LIMIT);
    const sortField = req.query.sort || "createdAt";
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const projection = req.query.fields ? req.query.fields.split(",").join(" ") : "";

    const data = await Group.find(filter)
      .select(projection)
      .sort({ [sortField]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Group.countDocuments(filter);

    res.json({ data, page, limit, total });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) {
      throw { status: 404, message: "Data tidak ditemukan" };
    }
    res.json(group);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const baru = await Group.create({
      nama: req.body.nama,
      deskripsi: req.body.deskripsi,
      pembuatId: req.body.pembuatId,
    });
    res.status(201).json(baru);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const updates = {};
    if (Object.prototype.hasOwnProperty.call(req.body, "nama")) {
      updates.nama = req.body.nama;
    }
    if (Object.prototype.hasOwnProperty.call(req.body, "deskripsi")) {
      updates.deskripsi = req.body.deskripsi;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Tidak ada data grup untuk diperbarui." });
    }

    const group = await Group.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!group) {
      throw { status: 404, message: "Grup tidak ditemukan." };
    }

    res.json(group);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);
    if (!group) {
      throw { status: 404, message: "Grup tidak ditemukan." };
    }

    res.json({ message: "Grup berhasil dihapus." });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getById, create, update, remove };