import { useNavigate } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'

export default function DailyChallenge({ challenge }) {
  const navigate = useNavigate()

  if (!challenge) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20">
        <p className="text-gray-400">Loading today's challenge...</p>
      </div>
    )
  }

  const progress = challenge.progress || 0
  const target = challenge.target || 1
  const percentage = Math.min((progress / target) * 100, 100)

  return (
    <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-lg rounded-xl p-6 border border-yellow-500/30 hover:border-yellow-500/50 transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Daily Challenge</h3>
          <p className="text-gray-300">{challenge.description}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-yellow-400">{challenge.reward}</div>
          <p className="text-xs text-gray-400">points</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-300">Progress</span>
          <span className="text-sm font-semibold text-yellow-400">{progress}/{target}</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Action Button */}
      {percentage < 100 ? (
        <button
          onClick={() => navigate('/predictions')}
          className="w-full mt-4 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
        >
          Continue Challenge <FiChevronRight />
        </button>
      ) : (
        <div className="w-full mt-4 bg-green-600/20 border border-green-500/50 text-green-300 font-semibold py-2 rounded-lg text-center">
          ✓ Challenge Complete!
        </div>
      )}
    </div>
  )
}
