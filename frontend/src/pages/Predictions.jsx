import { useEffect, useState } from 'react'
import { useGame } from '../context/GameContext'
import gameService from '../services/gameService'
import { FiCalendar, FiClock, FiTrendingUp } from 'react-icons/fi'
import { GiSoccerBall } from 'react-icons/gi'
import PredictionModal from '../components/predictions/PredictionModal'
import PredictionCard from '../components/predictions/PredictionCard'

const Predictions = () => {
  const { refreshStats } = useGame()
  const [upcomingMatches, setUpcomingMatches] = useState([])
  const [myPredictions, setMyPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [activeTab, setActiveTab] = useState('upcoming')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [matches, predictions] = await Promise.all([
        gameService.getUpcomingMatches(),
        gameService.getUserPredictions()
      ])
      setUpcomingMatches(matches)
      setMyPredictions(predictions)
    } catch (error) {
      console.error('Failed to load predictions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePredictionSubmit = async (prediction) => {
    try {
      await gameService.makePrediction(selectedMatch._id, prediction)
      setSelectedMatch(null)
      await loadData()
      await refreshStats()
    } catch (error) {
      console.error('Failed to submit prediction:', error)
      throw error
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
          <h1 className="text-3xl font-bold text-gray-800">Predictions</h1>
          <p className="text-gray-600 mt-1">Make your predictions and earn points</p>
        </div>
        <GiSoccerBall className="text-6xl text-primary-600 opacity-20" />
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'upcoming'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          Upcoming Matches ({upcomingMatches.length})
        </button>
        <button
          onClick={() => setActiveTab('my-predictions')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'my-predictions'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          My Predictions ({myPredictions.length})
        </button>
      </div>

      {/* Content */}
      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {upcomingMatches.length > 0 ? (
            upcomingMatches.map((match) => (
              <div
                key={match._id}
                className="card hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedMatch(match)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {match.sport || 'Football'}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center">
                        <FiCalendar className="mr-1" />
                        {formatDate(match.date)}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center">
                        <FiClock className="mr-1" />
                        {formatTime(match.date)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between max-w-2xl">
                      <div className="text-center flex-1">
                        <p className="text-xl font-bold text-gray-800">{match.homeTeam}</p>
                      </div>
                      <div className="px-6">
                        <span className="text-2xl font-bold text-gray-400">VS</span>
                      </div>
                      <div className="text-center flex-1">
                        <p className="text-xl font-bold text-gray-800">{match.awayTeam}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedMatch(match)
                    }}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <FiTrendingUp />
                    <span>Predict</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="card text-center py-12">
              <GiSoccerBall className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No upcoming matches available</p>
              <p className="text-gray-400 text-sm mt-2">Check back later for new matches</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'my-predictions' && (
        <div className="space-y-4">
          {myPredictions.length > 0 ? (
            myPredictions.map((prediction) => (
              <PredictionCard key={prediction._id} prediction={prediction} />
            ))
          ) : (
            <div className="card text-center py-12">
              <FiTrendingUp className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No predictions yet</p>
              <p className="text-gray-400 text-sm mt-2">Start predicting to earn points!</p>
            </div>
          )}
        </div>
      )}

      {/* Prediction Modal */}
      {selectedMatch && (
        <PredictionModal
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
          onSubmit={handlePredictionSubmit}
        />
      )}
    </div>
  )
}

export default Predictions
