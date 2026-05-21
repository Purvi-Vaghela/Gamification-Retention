const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Prediction = require('../models/Prediction');
const User = require('../models/User');

// Make a prediction
router.post('/', auth, async (req, res) => {
  try {
    const { matchId, predictedWinner, homeScore, awayScore } = req.body;

    // Check if user already made a prediction for this match
    const existingPrediction = await Prediction.findOne({
      userId: req.user.userId,
      matchId
    });

    if (existingPrediction) {
      return res.status(400).json({ message: 'You already made a prediction for this match' });
    }

    // Create prediction
    const prediction = new Prediction({
      userId: req.user.userId,
      matchId,
      predictedWinner,
      predictedScore: homeScore && awayScore ? { home: homeScore, away: awayScore } : null,
      status: 'pending',
      pointsEarned: 0
    });

    await prediction.save();

    // Update user stats and streak
    const user = await User.findById(req.user.userId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if last prediction was yesterday
    if (user.lastPredictionDate) {
      const lastPrediction = new Date(user.lastPredictionDate);
      lastPrediction.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today - lastPrediction) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === 1) {
        // Continue streak
        user.streak += 1;
      } else if (daysDiff > 1) {
        // Reset streak
        user.streak = 1;
      }
      // If same day, don't change streak
    } else {
      // First prediction
      user.streak = 1;
    }

    user.lastPredictionDate = new Date();
    user.totalPredictions += 1;
    await user.save();

    // Populate match data for response
    const populatedPrediction = await Prediction.findById(prediction._id);

    res.status(201).json(populatedPrediction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user predictions
router.get('/my-predictions', auth, async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(predictions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user predictions (alternative endpoint)
router.get('/user', auth, async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(50);
      
    res.json(predictions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
