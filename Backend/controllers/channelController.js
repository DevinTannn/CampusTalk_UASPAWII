const Channel = require("../models/channelModel");

const MAX_LIMIT = 100;

async function getAll(req, res, next) {
  try {
    const filter = {};
    if (req.query.name) {
      filter.name = { $regex: req.query.name, $options: 'i' };
    }
    if (req.query.kelas) {
      filter.kelas = { $regex: req.query.kelas, $options: 'i' };
    }
    if (req.query.dosenId) {
      filter.dosenId = req.query.dosenId;
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, MAX_LIMIT);
    const sortField = req.query.sort || "createdAt";
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const projection = req.query.fields ? req.query.fields.split(",").join(" ") : "";

    const data = await Channel.find(filter)
      .select(projection)
      .sort({ [sortField]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Channel.countDocuments(filter);

    res.json({ data, page, limit, total });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) {
      throw { status: 404, message: "Data tidak ditemukan" };
    }
    res.json(channel);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const baru = await Channel.create(req.body);
    res.status(201).json(baru);
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getById, create };