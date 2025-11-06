const Diary = require('../models/diaryModel');
const jwt = require('jsonwebtoken');

function getUserId(req) {
  const token = req.headers.authorization?.split(' ')[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  return decoded.userId;
}

// ➕ Add Diary
exports.addDiary = async (req, res) => {
  try {
    const userId = getUserId(req);
    const newDiary = new Diary({ userId, ...req.body });
    await newDiary.save();
    res.json({ message: 'Diary added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📚 Get All Diaries
exports.getAllDiaries = async (req, res) => {
  try {
    const userId = getUserId(req);
    const diaries = await Diary.find({ userId }).sort({ date: -1 });
    res.json(diaries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✏️ Update Diary
exports.updateDiary = async (req, res) => {
  try {
    await Diary.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: 'Diary updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ Delete Diary
exports.deleteDiary = async (req, res) => {
  try {
    await Diary.findByIdAndDelete(req.params.id);
    res.json({ message: 'Diary deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
