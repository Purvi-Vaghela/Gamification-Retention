// Level Configuration
export const LEVELS = [
  { level: 1, name: 'Rookie', minPoints: 0, maxPoints: 100, color: 'gray' },
  { level: 2, name: 'Fan', minPoints: 101, maxPoints: 300, color: 'blue' },
  { level: 3, name: 'Expert', minPoints: 301, maxPoints: 600, color: 'purple' },
  { level: 4, name: 'Legend', minPoints: 601, maxPoints: 1000, color: 'orange' },
  { level: 5, name: 'Champion', minPoints: 1001, maxPoints: Infinity, color: 'gold' }
]

// Points Configuration
export const POINTS = {
  CORRECT_WINNER: 10,
  EXACT_SCORE: 25,
  STREAK_BONUS: 5,
  DAILY_CHALLENGE: 50
}

// Achievement Types
export const ACHIEVEMENT_TYPES = {
  FIRST_PREDICTION: 'first_prediction',
  STREAK_3: 'streak_3',
  STREAK_7: 'streak_7',
  STREAK_30: 'streak_30',
  POINTS_100: 'points_100',
  POINTS_500: 'points_500',
  POINTS_1000: 'points_1000',
  PERFECT_WEEK: 'perfect_week',
  TOP_10: 'top_10',
  TOP_3: 'top_3'
}

// Match Status
export const MATCH_STATUS = {
  UPCOMING: 'upcoming',
  LIVE: 'live',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
}

// Prediction Status
export const PREDICTION_STATUS = {
  PENDING: 'pending',
  CORRECT: 'correct',
  INCORRECT: 'incorrect'
}

// Sports
export const SPORTS = [
  { id: 'cricket', name: 'Cricket', emoji: '🏏' },
  { id: 'football', name: 'Football', emoji: '⚽' },
  { id: 'basketball', name: 'Basketball', emoji: '🏀' },
  { id: 'tennis', name: 'Tennis', emoji: '🎾' },
  { id: 'baseball', name: 'Baseball', emoji: '⚾' },
  { id: 'hockey', name: 'Hockey', emoji: '🏒' }
]

// Leaderboard Periods
export const LEADERBOARD_PERIODS = {
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  ALL_TIME: 'all'
}
