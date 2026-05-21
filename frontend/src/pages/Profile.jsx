import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useGame } from '../context/GameContext'
import gameService from '../services/gameService'
import { FiUser, FiAward, FiTrendingUp, FiTarget } from 'react-icons/fi'
import { GiTrophy, GiFire } from 'react-icons/gi'

const Profile = () => {
  const { user } = useAuth()
  const { stats } = useGame()
  const [achievements, setAchievements] = useState([])
  const [predictionStats, setPredictionStats] = useState({
    total: 0,
    correct: 0,
    accuracy: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfileData()
  }, [])

  const loadProfileData = async () => {
    setLoading(true)
    try {
      const [achievementsData, predictions] = await Promise.all([
        gameService.getUserAchievements(),
        gameService.getUserPredictions()
      ])
      
      setAchievements(achievementsData)
      
      const total = predictions.length
      const correct = predictions.filter(p => p.status === 'correct').length
      const accuracy = total > 0 ? ((correct / total) * 100).toFixed(1) : 0
      
      setPredictionStats({ total, correct, accuracy })
    } catch (error) {
      console.error('Failed to load profile data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getLevelName = (level) => {
    const levels = ['Rookie', 'Fan', 'Expert', 'Legend', 'Champion']
    return levels[level - 1] || 'Rookie'
  }

  const getProgressToNextLevel = () => {
    const levelThresholds = [0, 100, 300, 600, 1000]
    const currentLevel = stats.level
    const nextThreshold = levelThresholds[currentLevel] || 1000
    const prevThreshold = levelThresholds[currentLevel - 1] || 0
    const progress = ((stats.points - prevThreshold) / (nextThreshold - prevThreshold)) * 100
    return Math.min(progress, 100)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{user?.username}</h1>
            <p className="text-white/90 mb-3">{user?.email}</p>
            <div className="flex items-center space-x-4">
              <span className="bg-white/20 px-4 py-1 rounded-full text-sm font-semibold">
                Level {stats.level} - {getLevelName(stats.level)}
              </span>
              <span className="bg-white/20 px-4 py-1 rounded-full text-sm font-semibold">
                Rank #{stats.rank || '---'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between mb-3">
            <GiTrophy className="text-4xl text-primary-600" />
            <span className="text-3xl font-bold text-primary-600">{stats.points}</span>
          </div>
          <p className="text-gray-700 font-semibold">Total Points</p>
        </div>

        <div className="card bg-gradient-to-br from-orange-50 to-orange-100">
          <div className="flex items-center justify-between mb-3">
            <GiFire className="text-4xl text-orange-600" />
            <span className="text-3xl font-bold text-orange-600">{stats.streak}</span>
          </div>
          <p className="text-gray-700 font-semibold">Day Streak</p>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between mb-3">
            <FiTarget className="text-4xl text-green-600" />
            <span className="text-3xl font-bold text-green-600">{predictionStats.accuracy}%</span>
          </div>
          <p className="text-gray-700 font-semibold">Accuracy</p>
        </div>

        <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between mb-3">
            <FiTrendingUp className="text-4xl text-purple-600" />
            <span className="text-3xl font-bold text-purple-600">{predictionStats.total}</span>
          </div>
          <p className="text-gray-700 font-semibold">Total Predictions</p>
        </div>
      </div>

      {/* Level Progress */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Level Progress</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 font-semibold">
              Level {stats.level} - {getLevelName(stats.level)}
            </span>
            <span className="text-gray-600">
              {stats.points} / {[100, 300, 600, 1000][stats.level] || 1000} points
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-primary-600 to-purple-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${getProgressToNextLevel()}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">
            {stats.level < 5
              ? `${[100, 300, 600, 1000][stats.level] - stats.points} points to next level`
              : 'Max level reached!'}
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <FiAward className="mr-2" />
          Achievements & Badges
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {achievements.length > 0 ? (
            achievements.map((achievement) => (
              <div
                key={achievement._id}
                className={`p-4 rounded-lg text-center transition-all ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-300'
                    : 'bg-gray-100 opacity-50'
                }`}
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <p className="font-bold text-gray-800 text-sm">{achievement.name}</p>
                <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
                {achievement.unlocked && (
                  <span className="inline-block mt-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Unlocked ✓
                  </span>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <FiAward className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No achievements yet</p>
              <p className="text-gray-400 text-sm mt-2">Keep playing to unlock badges!</p>
            </div>
          )}
        </div>
      </div>

      {/* Prediction Stats */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Prediction Statistics</h3>
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-primary-600">{predictionStats.total}</p>
            <p className="text-gray-600 mt-1">Total Predictions</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-green-600">{predictionStats.correct}</p>
            <p className="text-gray-600 mt-1">Correct</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-orange-600">{predictionStats.accuracy}%</p>
            <p className="text-gray-600 mt-1">Accuracy</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
