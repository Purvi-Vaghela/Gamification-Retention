import { FiZap } from 'react-icons/fi'

const DailyChallengeCard = ({ challenge }) => {
  if (!challenge) return null

  const progress = challenge.target > 0 ? (challenge.progress / challenge.target) * 100 : 0

  return (
    <div className="card bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <FiZap className="text-4xl text-yellow-600 mt-1" />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Daily Challenge</h3>
            <p className="text-gray-700 mb-3">{challenge.description}</p>
            
            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold text-gray-800">
                  {challenge.progress}/{challenge.target}
                </span>
              </div>
              <div className="w-full bg-yellow-200 rounded-full h-3">
                <div
                  className="bg-yellow-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm font-semibold text-yellow-700">
                🏆 Reward: {challenge.reward} points
              </span>
              {challenge.completed && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Completed ✓
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyChallengeCard
