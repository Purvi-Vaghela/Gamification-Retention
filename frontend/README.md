# Vibe - Gamification & Retention Platform (Frontend)

A React-based frontend for the Vibe gamification platform that enables users to make predictions, earn points, and compete on leaderboards.

## 🚀 Features

- **User Authentication** - Login, Register, and Onboarding
- **Dashboard** - Overview of points, level, streak, and daily challenges
- **Predictions** - Make predictions on upcoming matches
- **Leaderboard** - Global rankings with weekly/monthly/all-time views
- **Profile** - User stats, achievements, and badges
- **Real-time Updates** - Live match scores and leaderboard updates
- **Responsive Design** - Mobile-friendly with Tailwind CSS

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - API calls
- **Context API** - State management
- **React Icons** - Icon library
- **Socket.io Client** - Real-time features

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your API URL:
```
VITE_API_URL=http://localhost:5000/api
```

## 🏃 Running the App

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Shared components (Navbar, Layout, etc.)
│   └── predictions/     # Prediction-specific components
├── pages/               # Page components
├── context/             # React Context providers
├── services/            # API service functions
├── utils/               # Utility functions
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎨 Key Components

- **Dashboard** - User overview with stats and quick actions
- **Predictions** - View upcoming matches and make predictions
- **Leaderboard** - Rankings with podium display for top 3
- **Profile** - User achievements and statistics
- **Onboarding** - Multi-step preference setup

## 🔗 API Integration

The frontend connects to the backend API through the `services/` directory:
- `authService.js` - Authentication endpoints
- `gameService.js` - Game-related endpoints
- `api.js` - Axios instance with interceptors

## 🎯 Next Steps

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open http://localhost:3000 in your browser
4. Make sure the backend API is running on port 5000

## 📝 Notes

- The app uses JWT tokens stored in localStorage for authentication
- All API calls include automatic token injection via Axios interceptors
- Unauthorized requests (401) automatically redirect to login
- The app is fully responsive and works on mobile devices
