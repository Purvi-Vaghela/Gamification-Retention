const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Get user stats
router.get('/stats', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('points level streak totalPredictions correctPredictions');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Calculate rank (simplified - count users with more points)
    const rank = await User.countDocuments({ points: { $gt: user.points } }) + 1;
    
    // Calculate accuracy
    const accuracy = user.totalPredictions > 0 
      ? ((user.correctPredictions / user.totalPredictions) * 100).toFixed(1)
      : 0;

    res.json({
      points: user.points,
      level: user.level,
      streak: user.streak,
      rank: rank,
      totalPredictions: user.totalPredictions,
      correctPredictions: user.correctPredictions,
      accuracy: parseFloat(accuracy)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get daily challenge
router.get('/daily-challenge', auth, async (req, res) => {
  try {
    // For now, return a mock daily challenge
    // In production, this would come from a DailyChallenge model
    const today = new Date().toDateString();
    
    const challenges = [
      'Predict 3 IPL matches correctly today',
      'Make predictions for all today\'s IPL matches',
      'Predict the winner of Mumbai Indians vs Chennai Super Kings',
      'Maintain your prediction streak',
      'Earn 50 points today from correct predictions'
    ];
    
    const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
    
    res.json({
      _id: 'daily-' + today,
      description: randomChallenge,
      target: 3,
      progress: 0,
      reward: 50,
      completed: false,
      expiresAt: new Date(new Date().setHours(23, 59, 59, 999))
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
