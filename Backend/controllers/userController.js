const User = require("../models/userModel");

const MAX_LIMIT = 100;

async function getAll(req, res, next) {
  try {
    const filter = {};

    if (req.query.nama) {
      filter.nama = { $regex: req.query.nama, $options: 'i' };
    }
    if (req.query.email) {
      filter.email = { $regex: req.query.email, $options: 'i' };
    }
    if (req.query.role) {
      filter.role = req.query.role;
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, MAX_LIMIT);
    const sortField = req.query.sort || "createdAt";
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const projection = req.query.fields ? req.query.fields.split(",").join(" ") : "";

    const data = await User.find(filter)
      .select(projection)
      .sort({ [sortField]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await User.countDocuments(filter);

    res.json({ data, page, limit, total });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      throw { status: 404, message: "Data tidak ditemukan" };
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const baru = await User.create(req.body);
    res.status(201).json(baru);
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, getById, create };