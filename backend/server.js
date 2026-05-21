const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/rooms', require('./routes/rooms'));
app.use('/api/game', require('./routes/game'));
app.use('/api/matches', require('./routes/matches'));
app.use('/api/predictions', require('./routes/predictions'));
app.use('/api/leaderboard', require('./routes/leaderboard'));
app.use('/api/achievements', require('./routes/achievements'));

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Join a chat room
  socket.on('joinRoom', ({ roomId, userId, username }) => {
    socket.join(roomId);
    console.log(`${username} joined room: ${roomId}`);
    
    // Notify others in the room
    socket.to(roomId).emit('userJoined', {
      userId,
      username,
      message: `${username} has joined the room`
    });
  });

  // Handle chat messages
  socket.on('chatMessage', ({ roomId, userId, username, message }) => {
    const messageData = {
      userId,
      username,
      message,
      timestamp: new Date()
    };
    
    // Broadcast to all users in the room
    io.to(roomId).emit('message', messageData);
  });

  // Leave room
  socket.on('leaveRoom', ({ roomId, username }) => {
    socket.leave(roomId);
    socket.to(roomId).emit('userLeft', {
      username,
      message: `${username} has left the room`
    });
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'StreakMaster API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
