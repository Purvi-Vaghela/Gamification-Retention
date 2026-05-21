const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Get leaderboard
router.get('/', auth, async (req, res) => {
  try {
    const { period = 'all-time' } = req.query;

    // Get top users sorted by points
    const users = await User.find()
      .select('username points level streak avatar')
      .sort({ points: -1 })
      .limit(100);

    // Format response
    const leaderboard = users.map((user, index) => ({
      _id: user._id,
      username: user.username,
      points: user.points,
      level: user.level,
      streak: user.streak,
      avatar: user.avatar,
      rank: index + 1
    }));

    res.json(leaderboard);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
