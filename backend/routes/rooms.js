const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const auth = require('../middleware/auth');

// Get all active rooms
router.get('/', auth, async (req, res) => {
  try {
    const rooms = await Room.find({ isActive: true })
      .populate('creator', 'username avatar')
      .populate('members', 'username avatar')
      .sort({ createdAt: -1 });

    res.json(rooms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get room by ID
router.get('/:roomId', auth, async (req, res) => {
  try {
    const room = await Room.findById(req.params.roomId)
      .populate('creator', 'username avatar')
      .populate('members', 'username avatar');

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    res.json(room);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create room
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, type, sport, team, matchId } = req.body;

    const room = new Room({
      name,
      description,
      type,
      sport,
      team,
      matchId,
      creator: req.user.userId,
      members: [req.user.userId]
    });

    await room.save();
    await room.populate('creator', 'username avatar');

    res.status(201).json(room);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Join room
router.post('/:roomId/join', auth, async (req, res) => {
  try {
    const room = await Room.findById(req.params.roomId);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    // Check if already a member
    if (room.members.includes(req.user.userId)) {
      return res.status(400).json({ message: 'Already a member of this room' });
    }

    room.members.push(req.user.userId);
    await room.save();

    res.json(room);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Leave room
router.post('/:roomId/leave', auth, async (req, res) => {
  try {
    const room = await Room.findById(req.params.roomId);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    room.members = room.members.filter(id => id.toString() !== req.user.userId);
    await room.save();

    res.json({ message: 'Left room successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
