import { useEffect } from 'react'
import { useGame } from '../context/GameContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { FiTarget, FiTrendingUp, FiAward } from 'react-icons/fi'
import { GiTrophy } from 'react-icons/gi'

export default function Dashboard() {
  const { user } = useAuth()
  const { stats, dailyChallenge, matches, loading, loadGameData } = useGame()

  useEffect(() => {
    loadGameData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-300">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2 mb-8">
          <h1 className="text-4xl font-bold text-white">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{user?.username || 'Player'}</span>!
          </h1>
          <p className="text-gray-400">Here's your gaming dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Points Card */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">Total Points</p>
                <p className="text-3xl font-bold">{stats.points || 0}</p>
                <p className="text-xs opacity-75 mt-1">Keep predicting!</p>
              </div>
              <div className="text-5xl opacity-50">💰</div>
            </div>
          </div>

          {/* Level Card */}
          <div className="bg-gradient-to-br from-purple-600 to-purple-400 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">Level</p>
                <p className="text-3xl font-bold">{stats.level || 1}</p>
                <p className="text-xs opacity-75 mt-1">Level {stats.level || 1}</p>
              </div>
              <div className="text-5xl opacity-50">🎖️</div>
            </div>
          </div>

          {/* Streak Card */}
          <div className="bg-gradient-to-br from-orange-600 to-orange-400 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">Streak</p>
                <p className="text-3xl font-bold">{stats.streak || 0}</p>
                <p className="text-xs opacity-75 mt-1">days in a row</p>
              </div>
              <div className="text-5xl opacity-50">🔥</div>
            </div>
          </div>

          {/* Rank Card */}
          <div className="bg-gradient-to-br from-yellow-600 to-yellow-400 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">Rank</p>
                <p className="text-3xl font-bold">#{stats.rank || 'N/A'}</p>
                <p className="text-xs opacity-75 mt-1">Global ranking</p>
              </div>
              <div className="text-5xl opacity-50">🏆</div>
            </div>
          </div>
        </div>

        {/* Daily Challenge */}
        {dailyChallenge && (
          <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-lg rounded-xl p-6 border border-yellow-500/30">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="text-4xl">⚡</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Daily Challenge</h3>
                  <p className="text-gray-300 mb-3">{dailyChallenge.description}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-yellow-400">
                      Reward: {dailyChallenge.reward} points
                    </span>
                    <span className="text-sm text-gray-400">
                      Progress: {dailyChallenge.progress}/{dailyChallenge.target}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/predictions"
            className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition group"
          >
            <FiTarget className="text-4xl text-purple-400 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-white mb-2">Make Predictions</h3>
            <p className="text-gray-400 text-sm">
              {matches?.length || 0} upcoming matches available
            </p>
          </Link>

          <Link
            to="/leaderboard"
            className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition group"
          >
            <FiTrendingUp className="text-4xl text-purple-400 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-white mb-2">Leaderboard</h3>
            <p className="text-gray-400 text-sm">See where you rank globally</p>
          </Link>

          <Link
            to="/profile"
            className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition group"
          >
            <FiAward className="text-4xl text-purple-400 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-white mb-2">Achievements</h3>
            <p className="text-gray-400 text-sm">View your badges and rewards</p>
          </Link>
        </div>

        {/* Upcoming Matches */}
        {matches && matches.length > 0 && (
          <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20">
            <h3 className="text-xl font-bold text-white mb-4">Upcoming Matches</h3>
            <div className="space-y-4">
              {matches.slice(0, 3).map((match) => (
                <div
                  key={match._id}
                  className="bg-slate-700/30 rounded-lg p-4 hover:bg-slate-700/50 transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-purple-600/30 text-purple-300 px-2 py-1 rounded text-xs font-semibold">
                          {match.sport}
                        </span>
                        <span className="text-gray-400 text-sm">
                          {new Date(match.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between max-w-2xl">
                        <p className="text-white font-semibold">{match.homeTeam}</p>
                        <span className="text-gray-400 mx-4">VS</span>
                        <p className="text-white font-semibold">{match.awayTeam}</p>
                      </div>
                    </div>
                    <Link
                      to="/predictions"
                      className="ml-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-lg transition"
                    >
                      Predict
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
