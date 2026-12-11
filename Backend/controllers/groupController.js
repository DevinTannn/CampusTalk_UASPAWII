const Group = require("../models/groupModel");

const MAX_LIMIT = 100;

async function getAll(req, res, next) {
  try {
    const filter = {};
    if (req.query.nama) {
      filter.nama = { $regex: req.query.nama, $options: 'i' };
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
    const baru = await Group.create(req.body);
    res.status(201).json(baru);
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getById, create };