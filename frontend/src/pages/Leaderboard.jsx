import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import gameService from '../services/gameService'
import { FiAward, FiTrendingUp } from 'react-icons/fi'
import { GiTrophy, GiPodium } from 'react-icons/gi'

const Leaderboard = () => {
  const { user } = useAuth()
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState('all')

  useEffect(() => {
    loadLeaderboard()
  }, [period])

  const loadLeaderboard = async () => {
    setLoading(true)
    try {
      const data = await gameService.getLeaderboard(period)
      setLeaderboard(data)
    } catch (error) {
      console.error('Failed to load leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const getRankColor = (rank) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600'
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500'
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600'
    return 'bg-gray-100'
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Leaderboard</h1>
          <p className="text-gray-600 mt-1">See how you rank against other players</p>
        </div>
        <GiPodium className="text-6xl text-primary-600 opacity-20" />
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2">
        {['weekly', 'monthly', 'all'].map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              period === p
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* 2nd Place */}
          <div className="card text-center pt-12 bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="text-6xl mb-3">🥈</div>
            <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white text-2xl font-bold">
              {leaderboard[1]?.username?.charAt(0).toUpperCase()}
            </div>
            <p className="font-bold text-lg text-gray-800">{leaderboard[1]?.username}</p>
            <p className="text-2xl font-bold text-gray-600 mt-2">{leaderboard[1]?.points}</p>
            <p className="text-sm text-gray-500">points</p>
          </div>

          {/* 1st Place */}
          <div className="card text-center bg-gradient-to-br from-yellow-50 to-yellow-100 border-4 border-yellow-400 transform scale-105">
            <div className="text-7xl mb-3">🥇</div>
            <div className="w-24 h-24 mx-auto mb-3 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white text-3xl font-bold">
              {leaderboard[0]?.username?.charAt(0).toUpperCase()}
            </div>
            <p className="font-bold text-xl text-gray-800">{leaderboard[0]?.username}</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{leaderboard[0]?.points}</p>
            <p className="text-sm text-gray-500">points</p>
            <GiTrophy className="text-4xl text-yellow-600 mx-auto mt-3" />
          </div>

          {/* 3rd Place */}
          <div className="card text-center pt-12 bg-gradient-to-br from-orange-50 to-orange-100">
            <div className="text-6xl mb-3">🥉</div>
            <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-2xl font-bold">
              {leaderboard[2]?.username?.charAt(0).toUpperCase()}
            </div>
            <p className="font-bold text-lg text-gray-800">{leaderboard[2]?.username}</p>
            <p className="text-2xl font-bold text-orange-600 mt-2">{leaderboard[2]?.points}</p>
            <p className="text-sm text-gray-500">points</p>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <FiAward className="mr-2" />
          All Rankings
        </h3>
        <div className="space-y-2">
          {leaderboard.map((player, index) => (
            <div
              key={player._id}
              className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                player._id === user?._id
                  ? 'bg-primary-50 border-2 border-primary-300'
                  : index < 3
                  ? getRankColor(index + 1) + ' text-white'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center space-x-4 flex-1">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    index < 3 ? 'bg-white/20' : 'bg-gray-200'
                  }`}
                >
                  {getRankIcon(index + 1)}
                </div>
                <div className="flex-1">
                  <p className={`font-bold ${index < 3 ? 'text-white' : 'text-gray-800'}`}>
                    {player.username}
                    {player._id === user?._id && (
                      <span className="ml-2 text-sm font-normal">(You)</span>
                    )}
                  </p>
                  <p className={`text-sm ${index < 3 ? 'text-white/80' : 'text-gray-600'}`}>
                    Level {player.level} • {player.streak} day streak
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-2xl font-bold ${index < 3 ? 'text-white' : 'text-primary-600'}`}>
                  {player.points}
                </p>
                <p className={`text-sm ${index < 3 ? 'text-white/80' : 'text-gray-500'}`}>
                  points
                </p>
              </div>
            </div>
          ))}
        </div>

        {leaderboard.length === 0 && (
          <div className="text-center py-12">
            <FiTrendingUp className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No rankings available yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Leaderboard
