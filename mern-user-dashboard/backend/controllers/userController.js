const User = require('../models/User');
const { Parser } = require('json2csv');

// GET all users with filters, search, sort, pagination
exports.getUsers = async (req, res) => {
  try {
    const { search, gender, status, sort, page = 1, limit = 5 } = req.query;

    let query = {};

    if (search) query.fullName = { $regex: search, $options: 'i' };
    if (gender && gender !== 'All') query.gender = gender;
    if (status && status !== 'All') query.status = status;

    let sortOption = {};
    if (sort === 'asc') sortOption.fullName = 1;
    else if (sort === 'desc') sortOption.fullName = -1;
    else sortOption.createdAt = -1;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await User.countDocuments(query);
    const users = await User.find(query).sort(sortOption).skip(skip).limit(parseInt(limit));

    res.json({ users, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single user
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create user
exports.createUser = async (req, res) => {
  try {
    const { fullName, email, gender, status } = req.body;
    const profilePic = req.file ? `/uploads/${req.file.filename}` : '';
    const user = new User({ fullName, email, gender, status, profilePic });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update user
exports.updateUser = async (req, res) => {
  try {
    const { fullName, email, gender, status } = req.body;
    const update = { fullName, email, gender, status };
    if (req.file) update.profilePic = `/uploads/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH update status only
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Export to CSV
exports.exportCSV = async (req, res) => {
  try {
    const users = await User.find({}).lean();
    const fields = ['fullName', 'email', 'gender', 'status', 'createdAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(users);
    res.header('Content-Type', 'text/csv');
    res.attachment('users.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
