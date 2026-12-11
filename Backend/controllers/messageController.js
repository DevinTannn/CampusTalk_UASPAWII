const Message = require("../models/messageModel");

const MAX_LIMIT = 100;

async function getAll(req, res, next) {
  try {
    const filter = {};
    if (req.query.isi) {
      filter.isi = { $regex: req.query.isi, $options: 'i' };
    }
    if (req.query.userId) {
      filter.userId = req.query.userId;
    }
    if (req.query.channelId) {
      filter.channelId = req.query.channelId;
    }
    if (req.query.groupId) {
      filter.groupId = req.query.groupId;
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, MAX_LIMIT);
    const sortField = req.query.sort || "createdAt";
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const projection = req.query.fields ? req.query.fields.split(",").join(" ") : "";

    const data = await Message.find(filter)
      .select(projection)
      .sort({ [sortField]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Message.countDocuments(filter);

    res.json({ data, page, limit, total });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      throw { status: 404, message: "Data tidak ditemukan" };
    }
    res.json(message);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const baru = await Message.create(req.body);
    res.status(201).json(baru);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw { status: 404, message: "Data tidak ditemukan" };
    }
    res.json({ message: "Data berhasil dihapus" });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getById, create, remove };