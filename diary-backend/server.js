const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ MIDDLEWARES
app.use(cors());
app.use(express.json()); // ← this is REQUIRED

// ✅ ROUTES
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/diary', require('./routes/diaryRoutes'));

// ✅ DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
