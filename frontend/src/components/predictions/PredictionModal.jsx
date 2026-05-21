import { useState } from 'react'
import { FiX, FiCalendar, FiClock } from 'react-icons/fi'
import { GiTrophy } from 'react-icons/gi'

const PredictionModal = ({ match, onClose, onSubmit }) => {
  const [prediction, setPrediction] = useState({
    predictedWinner: '',
    homeScore: '',
    awayScore: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!prediction.predictedWinner) {
      setError('Please select a winner')
      return
    }

    setLoading(true)
    try {
      await onSubmit(prediction)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit prediction')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-purple-600 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Make Your Prediction</h2>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <FiX className="text-2xl" />
            </button>
          </div>
          <div className="flex items-center space-x-4 mt-3 text-white/90">
            <span className="flex items-center">
              <FiCalendar className="mr-1" />
              {formatDate(match.date)}
            </span>
            <span className="flex items-center">
              <FiClock className="mr-1" />
              {formatTime(match.date)}
            </span>
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Match Info */}
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div className="text-center flex-1">
                <p className="text-2xl font-bold text-gray-800 mb-2">{match.homeTeam}</p>
                <span className="text-sm text-gray-600">Home</span>
              </div>
              <div className="px-6">
                <span className="text-3xl font-bold text-gray-400">VS</span>
              </div>
              <div className="text-center flex-1">
                <p className="text-2xl font-bold text-gray-800 mb-2">{match.awayTeam}</p>
                <span className="text-sm text-gray-600">Away</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Winner Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Who will win? *
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPrediction({ ...prediction, predictedWinner: match.homeTeam })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  prediction.predictedWinner === match.homeTeam
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="font-bold text-gray-800">{match.homeTeam}</p>
              </button>
              <button
                type="button"
                onClick={() => setPrediction({ ...prediction, predictedWinner: 'Draw' })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  prediction.predictedWinner === 'Draw'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="font-bold text-gray-800">Draw</p>
              </button>
              <button
                type="button"
                onClick={() => setPrediction({ ...prediction, predictedWinner: match.awayTeam })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  prediction.predictedWinner === match.awayTeam
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <p className="font-bold text-gray-800">{match.awayTeam}</p>
              </button>
            </div>
          </div>

          {/* Score Prediction (Optional) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Predict the score (Optional - Bonus Points!)
            </label>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex-1">
                <label className="block text-xs text-gray-600 mb-1">{match.homeTeam}</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={prediction.homeScore}
                  onChange={(e) => setPrediction({ ...prediction, homeScore: e.target.value })}
                  className="input-field text-center text-2xl font-bold"
                  placeholder="0"
                />
              </div>
              <span className="text-3xl font-bold text-gray-400 mt-6">:</span>
              <div className="flex-1">
                <label className="block text-xs text-gray-600 mb-1">{match.awayTeam}</label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  value={prediction.awayScore}
                  onChange={(e) => setPrediction({ ...prediction, awayScore: e.target.value })}
                  className="input-field text-center text-2xl font-bold"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Points Info */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-200">
            <div className="flex items-start space-x-3">
              <GiTrophy className="text-3xl text-yellow-600 mt-1" />
              <div>
                <p className="font-bold text-gray-800 mb-2">Potential Rewards:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Correct winner: <span className="font-semibold">10 points</span></li>
                  <li>✓ Exact score: <span className="font-semibold">25 points</span></li>
                  <li>✓ Streak bonus: <span className="font-semibold">+5 points per day</span></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !prediction.predictedWinner}
            className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit Prediction'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default PredictionModal
