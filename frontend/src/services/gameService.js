import api from './api'

const gameService = {
  // User Stats
  async getUserStats() {
    const response = await api.get('/game/stats')
    return response.data
  },

  // Daily Challenge
  async getDailyChallenge() {
    const response = await api.get('/game/daily-challenge')
    return response.data
  },

  // Predictions
  async getUpcomingMatches() {
    const response = await api.get('/matches/upcoming')
    return response.data
  },

  async makePrediction(predictionData) {
    const response = await api.post('/predictions', predictionData)
    return response.data
  },

  async getPredictions() {
    const response = await api.get('/predictions/user')
    return response.data
  },

  async getUserPredictions() {
    const response = await api.get('/predictions/my-predictions')
    return response.data
  },

  // Leaderboard
  async getLeaderboard(period = 'all-time') {
    const response = await api.get(`/leaderboard?period=${period}`)
    return response.data
  },

  // Achievements/Badges
  async getUserBadges() {
    const response = await api.get('/achievements/badges')
    return response.data
  },

  async getUserAchievements() {
    const response = await api.get('/achievements')
    return response.data
  },

  // Live Matches
  async getLiveMatches() {
    const response = await api.get('/matches/live')
    return response.data
  },

  // Matches
  async getMatches(status = 'upcoming') {
    const response = await api.get(`/matches?status=${status}`)
    return response.data
  }
}

export default gameService
