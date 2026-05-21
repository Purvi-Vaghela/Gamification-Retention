const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Match = require('../models/Match');

// Get upcoming matches
router.get('/upcoming', auth, async (req, res) => {
  try {
    // Try to get matches from database
    let matches = await Match.find({ 
      status: 'upcoming',
      date: { $gte: new Date() }
    }).sort({ date: 1 }).limit(10);

    // If no matches in database, create some mock IPL matches
    if (matches.length === 0) {
      const mockMatches = [
        {
          homeTeam: 'Mumbai Indians',
          awayTeam: 'Chennai Super Kings',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        },
        {
          homeTeam: 'Royal Challengers Bangalore',
          awayTeam: 'Kolkata Knight Riders',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        },
        {
          homeTeam: 'Delhi Capitals',
          awayTeam: 'Punjab Kings',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        },
        {
          homeTeam: 'Rajasthan Royals',
          awayTeam: 'Sunrisers Hyderabad',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        },
        {
          homeTeam: 'Gujarat Titans',
          awayTeam: 'Lucknow Super Giants',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        },
        {
          homeTeam: 'Chennai Super Kings',
          awayTeam: 'Royal Challengers Bangalore',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        },
        {
          homeTeam: 'Kolkata Knight Riders',
          awayTeam: 'Mumbai Indians',
          sport: 'Cricket',
          league: 'IPL 2024',
          date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
          status: 'upcoming'
        }
      ];

      // Save mock matches to database
      matches = await Match.insertMany(mockMatches);
    }

    res.json(matches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get live matches
router.get('/live', auth, async (req, res) => {
  try {
    const matches = await Match.find({ status: 'live' }).sort({ date: -1 });
    res.json(matches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
