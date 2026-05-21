import { LEVELS } from '../../utils/constants'
import { getProgressToNextLevel } from '../../utils/helpers'

const LevelProgress = ({ points, level }) => {
  const currentLevelInfo = LEVELS.find(l => l.level === level)
  const nextLevelInfo = LEVELS.find(l => l.level === level + 1)
  const progress = getProgressToNextLevel(points, level)

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Level Progress</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-700 font-semibold">
            Level {level} - {currentLevelInfo?.name}
          </span>
          <span className="text-gray-600">
            {points} / {nextLevelInfo?.minPoints || 1000} points
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-primary-600 to-purple-600 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <p className="text-sm text-gray-600">
          {level < 5
            ? `${(nextLevelInfo?.minPoints || 1000) - points} points to next level`
            : 'Max level reached! 🎉'}
        </p>

        {/* Level Milestones */}
        <div className="grid grid-cols-5 gap-2 mt-6">
          {LEVELS.map((lvl) => (
            <div
              key={lvl.level}
              className={`text-center p-2 rounded-lg ${
                level >= lvl.level
                  ? 'bg-primary-100 border-2 border-primary-300'
                  : 'bg-gray-100'
              }`}
            >
              <p className={`text-xs font-semibold ${level >= lvl.level ? 'text-primary-600' : 'text-gray-500'}`}>
                {lvl.name}
              </p>
              <p className={`text-lg font-bold ${level >= lvl.level ? 'text-primary-600' : 'text-gray-400'}`}>
                {lvl.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LevelProgress
