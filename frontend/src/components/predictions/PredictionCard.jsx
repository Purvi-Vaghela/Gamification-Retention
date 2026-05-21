import { FiCalendar, FiClock, FiCheck, FiX } from 'react-icons/fi'
import { GiTrophy } from 'react-icons/gi'

const PredictionCard = ({ prediction }) => {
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

  const getStatusBadge = () => {
    switch (prediction.status) {
      case 'correct':
        return (
          <div className="flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
            <FiCheck className="text-xl" />
            <span className="font-semibold">Correct</span>
            <GiTrophy className="text-xl" />
          </div>
        )
      case 'incorrect':
        return (
          <div className="flex items-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-full">
            <FiX className="text-xl" />
            <span className="font-semibold">Incorrect</span>
          </div>
        )
      default:
        return (
          <div className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-semibold">
            Pending
          </div>
        )
    }
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
            {prediction.match?.sport || 'Football'}
          </span>
          <span className="text-gray-500 text-sm flex items-center">
            <FiCalendar className="mr-1" />
            {formatDate(prediction.match?.date)}
          </span>
          <span className="text-gray-500 text-sm flex items-center">
            <FiClock className="mr-1" />
            {formatTime(prediction.match?.date)}
          </span>
        </div>
        {getStatusBadge()}
      </div>

      <div className="grid grid-cols-3 gap-4 items-center mb-4">
        <div className="text-center">
          <p className="text-xl font-bold text-gray-800">{prediction.match?.homeTeam}</p>
          {prediction.match?.finalScore && (
            <p className="text-3xl font-bold text-primary-600 mt-2">
              {prediction.match.finalScore.home}
            </p>
          )}
        </div>
        <div className="text-center">
          <span className="text-2xl font-bold text-gray-400">VS</span>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-gray-800">{prediction.match?.awayTeam}</p>
          {prediction.match?.finalScore && (
            <p className="text-3xl font-bold text-primary-600 mt-2">
              {prediction.match.finalScore.away}
            </p>
          )}
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Your Prediction</p>
            <p className="font-bold text-gray-800">{prediction.predictedWinner}</p>
            {prediction.predictedScore && (
              <p className="text-sm text-gray-600">
                Score: {prediction.predictedScore.home} - {prediction.predictedScore.away}
              </p>
            )}
          </div>
          {prediction.pointsEarned !== undefined && (
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Points Earned</p>
              <p className="text-2xl font-bold text-primary-600">
                {prediction.pointsEarned > 0 ? `+${prediction.pointsEarned}` : prediction.pointsEarned}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PredictionCard
