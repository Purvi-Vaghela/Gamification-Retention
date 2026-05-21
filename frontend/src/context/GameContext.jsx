import { createContext, useState, useContext, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'
import gameService from '../services/gameService'

const GameContext = createContext(null)

export const GameProvider = ({ children }) => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    points: 0,
    level: 1,
    streak: 0,
    rank: null,
    totalPredictions: 0,
    correctPredictions: 0,
    accuracy: 0
  })
  const [dailyChallenge, setDailyChallenge] = useState(null)
  const [badges, setBadges] = useState([])
  const [predictions, setPredictions] = useState([])
  const [matches, setMatches] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user?._id) {
      loadGameData()
    }
  }, [user?._id])

  const loadGameData = useCallback(async () => {
    setLoading(true)
    try {
      const [userStats, challenge, userBadges, upcomingMatches, leaderboardData] = await Promise.all([
        gameService.getUserStats(),
        gameService.getDailyChallenge(),
        gameService.getUserBadges(),
        gameService.getUpcomingMatches(),
        gameService.getLeaderboard()
      ])

      setStats(userStats)
      setDailyChallenge(challenge)
      setBadges(userBadges)
      setMatches(upcomingMatches)
      setLeaderboard(leaderboardData)
    } catch (error) {
      console.error('Failed to load game data:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const updateStats = (newStats) => {
    setStats(prev => ({
      ...prev,
      ...newStats
    }))
  }

  const makePrediction = async (predictionData) => {
    try {
      const response = await gameService.makePrediction(predictionData)
      setPredictions(prev => [response, ...prev])
      await loadGameData()
      return response
    } catch (error) {
      throw error
    }
  }

  const getPredictions = async () => {
    try {
      const userPredictions = await gameService.getPredictions()
      setPredictions(userPredictions)
      return userPredictions
    } catch (error) {
      console.error('Failed to fetch predictions:', error)
    }
  }

  const refreshLeaderboard = async () => {
    try {
      const leaderboardData = await gameService.getLeaderboard()
      setLeaderboard(leaderboardData)
    } catch (error) {
      console.error('Failed to refresh leaderboard:', error)
    }
  }

  return (
    <GameContext.Provider
      value={{
        stats,
        dailyChallenge,
        badges,
        predictions,
        matches,
        leaderboard,
        loading,
        updateStats,
        makePrediction,
        getPredictions,
        loadGameData,
        refreshLeaderboard,
        setDailyChallenge
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export const useGame = () => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within GameProvider')
  }
  return context
}
