const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Get user achievements
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Mock achievements based on user stats
    const achievements = [
      {
        _id: '1',
        name: 'First Steps',
        description: 'Make your first prediction',
        icon: '🎯',
        unlocked: user.totalPredictions > 0
      },
      {
        _id: '2',
        name: 'Hot Streak',
        description: 'Maintain a 3-day streak',
        icon: '🔥',
        unlocked: user.streak >= 3
      },
      {
        _id: '3',
        name: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        icon: '⚡',
        unlocked: user.streak >= 7
      },
      {
        _id: '4',
        name: 'Century Club',
        description: 'Earn 100 points',
        icon: '💯',
        unlocked: user.points >= 100
      },
      {
        _id: '5',
        name: 'Half Century',
        description: 'Earn 500 points',
        icon: '🏆',
        unlocked: user.points >= 500
      },
      {
        _id: '6',
        name: 'Legend',
        description: 'Reach level 5',
        icon: '👑',
        unlocked: user.level >= 5
      }
    ];

    res.json(achievements);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user badges (alternative endpoint)
router.get('/badges', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Return mock badges
    const badges = [
      {
        _id: '1',
        name: 'Newcomer',
        icon: '🌟',
        unlocked: true
      }
    ];

    res.json(badges);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
