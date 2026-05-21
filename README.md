# 🔥 StreakMaster - IPL Prediction Platform

A full-stack gamification platform for IPL (Indian Premier League) match predictions with streak-based rewards, leaderboards, and achievements.

![StreakMaster](https://img.shields.io/badge/StreakMaster-IPL%20Predictions-purple?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-blue?style=flat-square)
![Node.js](https://img.shields.io/badge/Node.js-16+-green?style=flat-square)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0-brightgreen?style=flat-square)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [User Flow](#-user-flow)
- [Gamification System](#-gamification-system)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎯 Core Features
- **User Authentication** - Secure JWT-based authentication
- **IPL Match Predictions** - Predict winners and scores for upcoming IPL matches
- **Streak System** - Build daily prediction streaks for bonus points
- **Points & Levels** - Earn points and level up (Rookie → Champion)
- **Global Leaderboard** - Compete with players worldwide
- **Daily Challenges** - Complete challenges for bonus rewards
- **Achievements & Badges** - Unlock achievements based on performance
- **Real-time Updates** - Live match scores and leaderboard updates (Socket.io)

### 🏏 IPL-Specific Features
- All 10 IPL teams included
- Team-based personalization
- Match schedules and updates
- Player statistics (coming soon)
- Tournament predictions (coming soon)

### 🎮 Gamification Elements
- **5 Levels**: Rookie (0-100) → Fan (101-300) → Expert (301-600) → Legend (601-1000) → Champion (1000+)
- **Streak Bonuses**: +5 points per day streak
- **Prediction Points**: 
  - Correct winner: 10 points
  - Exact score: 25 points
  - Daily challenge: 50 points
- **Achievements**: First prediction, streak milestones, point milestones

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI library
- **Vite** - Build tool and dev server
- **React Router 6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication
- **React Icons** - Icon library
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Socket.io** - Real-time communication
- **express-validator** - Input validation
- **dotenv** - Environment variables

---

## 📁 Project Structure

```
StreakMaster/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Match.js              # Match schema
│   │   └── Prediction.js         # Prediction schema
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── game.js               # Game stats & challenges
│   │   ├── matches.js            # Match data
│   │   ├── predictions.js        # Prediction management
│   │   ├── leaderboard.js        # Rankings
│   │   └── achievements.js       # Badges & achievements
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express server
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/           # Reusable components
│   │   │   ├── dashboard/        # Dashboard components
│   │   │   ├── predictions/      # Prediction components
│   │   │   ├── leaderboard/      # Leaderboard components
│   │   │   └── profile/          # Profile components
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login page
│   │   │   ├── Register.jsx      # Registration page
│   │   │   ├── Onboarding.jsx    # Team selection
│   │   │   ├── Dashboard.jsx     # Main dashboard
│   │   │   ├── Predictions.jsx   # Predictions page
│   │   │   ├── Leaderboard.jsx   # Rankings page
│   │   │   └── Profile.jsx       # User profile
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # Authentication state
│   │   │   └── GameContext.jsx   # Game state
│   │   ├── services/
│   │   │   ├── api.js            # Axios instance
│   │   │   ├── authService.js    # Auth API calls
│   │   │   └── gameService.js    # Game API calls
│   │   ├── hooks/                # Custom React hooks
│   │   ├── utils/                # Helper functions
│   │   ├── App.jsx               # Main app component
│   │   └── main.jsx              # Entry point
│   ├── .env                      # Environment variables
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm** or **yarn**

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/streakmaster.git
cd streakmaster
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

---

## ⚙️ Configuration

### Backend Configuration

Create `.env` file in `backend/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/streakmaster
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/streakmaster

JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### Frontend Configuration

Create `.env` file in `frontend/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🏃 Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# or for development with auto-restart:
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Option 2: Using Concurrently (from root)

Install concurrently:
```bash
npm install -g concurrently
```

Add to root `package.json`:
```json
{
  "scripts": {
    "dev": "concurrently \"cd backend && npm start\" \"cd frontend && npm run dev\"",
    "install-all": "cd backend && npm install && cd ../frontend && npm install"
  }
}
```

Run both:
```bash
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

---

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### Complete Onboarding
```http
POST /api/auth/onboarding
Authorization: Bearer <token>
Content-Type: application/json

{
  "favoriteTeams": ["Mumbai Indians", "Chennai Super Kings"],
  "favoriteSports": ["cricket"],
  "notificationsEnabled": true
}
```

### Game Endpoints

#### Get User Stats
```http
GET /api/game/stats
Authorization: Bearer <token>
```

#### Get Daily Challenge
```http
GET /api/game/daily-challenge
Authorization: Bearer <token>
```

### Match Endpoints

#### Get Upcoming Matches
```http
GET /api/matches/upcoming
Authorization: Bearer <token>
```

#### Get Live Matches
```http
GET /api/matches/live
Authorization: Bearer <token>
```

### Prediction Endpoints

#### Make Prediction
```http
POST /api/predictions
Authorization: Bearer <token>
Content-Type: application/json

{
  "matchId": "match_id_here",
  "predictedWinner": "Mumbai Indians",
  "homeScore": 180,
  "awayScore": 175
}
```

#### Get User Predictions
```http
GET /api/predictions/my-predictions
Authorization: Bearer <token>
```

### Leaderboard Endpoints

#### Get Leaderboard
```http
GET /api/leaderboard?period=all-time
Authorization: Bearer <token>
```

Periods: `weekly`, `monthly`, `all-time`

### Achievement Endpoints

#### Get User Achievements
```http
GET /api/achievements
Authorization: Bearer <token>
```

---

## 👤 User Flow

### 1. Registration & Onboarding
```
Register → Login → Choose Favorite Teams → Dashboard
```

### 2. Making Predictions
```
Dashboard → Predictions → Select Match → Predict Winner/Score → Submit
```

### 3. Tracking Progress
```
Dashboard → View Stats (Points, Level, Streak, Rank)
Profile → View Achievements & Badges
Leaderboard → Compare with Others
```

### 4. Daily Engagement
```
Login Daily → Make Predictions → Maintain Streak → Complete Challenges → Earn Rewards
```

---

## 🎮 Gamification System

### Points System

| Action | Points |
|--------|--------|
| Correct Winner | 10 |
| Exact Score | 25 |
| Daily Challenge | 50 |
| Streak Bonus | +5 per day |

### Level System

| Level | Name | Points Required |
|-------|------|----------------|
| 1 | Rookie | 0 - 100 |
| 2 | Fan | 101 - 300 |
| 3 | Expert | 301 - 600 |
| 4 | Legend | 601 - 1000 |
| 5 | Champion | 1000+ |

### Streak System

- **Day 1**: Make first prediction → Streak = 1
- **Day 2**: Make prediction → Streak = 2
- **Day 3**: Make prediction → Streak = 3
- **Miss a day**: Streak resets to 0
- **Bonus**: +5 points per day of streak

### Achievements

- 🎯 **First Steps** - Make your first prediction
- 🔥 **Hot Streak** - 3-day streak
- ⚡ **Week Warrior** - 7-day streak
- 💯 **Century Club** - Earn 100 points
- 🏆 **Half Century** - Earn 500 points
- 👑 **Legend** - Reach level 5

---

## 🏏 IPL Teams

All 10 IPL teams are included:

1. **Mumbai Indians (MI)** 💙
2. **Chennai Super Kings (CSK)** 💛
3. **Royal Challengers Bangalore (RCB)** ❤️
4. **Kolkata Knight Riders (KKR)** 💜
5. **Delhi Capitals (DC)** 💙
6. **Punjab Kings (PBKS)** ❤️
7. **Rajasthan Royals (RR)** 💗
8. **Sunrisers Hyderabad (SRH)** 🧡
9. **Gujarat Titans (GT)** 💙
10. **Lucknow Super Giants (LSG)** 💙

---

## 📸 Screenshots

### Login Screen
```
┌─────────────────────────────────┐
│        StreakMaster             │
│  IPL Prediction Gaming Platform │
│                                 │
│  Email: [____________]          │
│  Password: [____________]       │
│                                 │
│  [        Login        ]        │
│                                 │
│  New to StreakMaster?           │
│  [   Create Account   ]         │
└─────────────────────────────────┘
```

### Dashboard
```
┌─────────────────────────────────────────┐
│  Welcome back, Username! 👋             │
│                                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │
│  │ 150  │ │ Lvl 2│ │ 5🔥  │ │ #42  │  │
│  │Points│ │ Fan  │ │Streak│ │ Rank │  │
│  └──────┘ └──────┘ └──────┘ └──────┘  │
│                                         │
│  ⚡ Daily Challenge                     │
│  Predict 3 IPL matches correctly        │
│  Progress: 1/3 | Reward: 50 points      │
│                                         │
│  📅 Upcoming Matches                    │
│  MI vs CSK - Tomorrow 7:30 PM           │
│  RCB vs KKR - Tomorrow 7:30 PM          │
└─────────────────────────────────────────┘
```

---

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
# Set NODE_ENV=production in .env
npm start
```

### Code Style

- **ESLint** for linting
- **Prettier** for formatting
- Follow React best practices
- Use functional components with hooks

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy `dist/` folder to Vercel or Netlify

3. Set environment variable:
```
VITE_API_URL=https://your-backend-api.com/api
```

### Backend (Heroku/Railway/Render)

1. Set environment variables on hosting platform
2. Deploy backend code
3. Ensure MongoDB connection string is set

### Database (MongoDB Atlas)

1. Create cluster on MongoDB Atlas
2. Whitelist IP addresses
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Contribution Guidelines

- Write clear commit messages
- Add tests for new features
- Update documentation
- Follow existing code style
- Test thoroughly before submitting PR

---

## 🐛 Known Issues

- [ ] Real-time score updates not yet implemented
- [ ] Mobile app version in development
- [ ] Player statistics feature pending
- [ ] Tournament bracket predictions coming soon

---

## 📝 Future Enhancements

### Phase 1 (Current)
- [x] User authentication
- [x] Match predictions
- [x] Streak system
- [x] Leaderboard
- [x] Achievements

### Phase 2 (Planned)
- [ ] Real-time match scores
- [ ] Player statistics
- [ ] Team performance analytics
- [ ] Social features (friends, groups)
- [ ] Push notifications

### Phase 3 (Future)
- [ ] Mobile app (React Native)
- [ ] Live commentary
- [ ] Video highlights
- [ ] Fantasy league integration
- [ ] Betting odds integration

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

- **Developer**: Your Name
- **Designer**: Designer Name
- **Project Manager**: PM Name

---

## 📞 Support

For support, email support@streakmaster.com or join our Discord server.

---

## 🙏 Acknowledgments

- IPL for the amazing cricket tournament
- React community for excellent tools
- MongoDB for reliable database
- All contributors and testers

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/streakmaster?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/streakmaster?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/streakmaster)
![GitHub license](https://img.shields.io/github/license/yourusername/streakmaster)

---

**Made with ❤️ for IPL fans worldwide**

**StreakMaster** - Master Your IPL Predictions 🔥🏆

---

## 🔗 Links

- **Live Demo**: https://streakmaster.vercel.app
- **API Documentation**: https://api.streakmaster.com/docs
- **Discord Community**: https://discord.gg/streakmaster
- **Twitter**: @StreakMasterApp

---

*Last Updated: 2024*
