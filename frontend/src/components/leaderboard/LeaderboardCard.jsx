import { getRankEmoji } from '../../utils/helpers'

const LeaderboardCard = ({ player, rank, isCurrentUser }) => {
  const getRankColor = (rank) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white'
    if (rank === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white'
    if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600 text-white'
    return 'bg-gray-50 hover:bg-gray-100'
  }

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg transition-all ${
        isCurrentUser
          ? 'bg-primary-50 border-2 border-primary-300'
          : getRankColor(rank)
      }`}
    >
      <div className="flex items-center space-x-4 flex-1">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
            rank <= 3 ? 'bg-white/20' : 'bg-gray-200'
          }`}
        >
          {getRankEmoji(rank)}
        </div>
        <div className="flex-1">
          <p className={`font-bold ${rank <= 3 && !isCurrentUser ? 'text-white' : 'text-gray-800'}`}>
            {player.username}
            {isCurrentUser && <span className="ml-2 text-sm font-normal">(You)</span>}
          </p>
          <p className={`text-sm ${rank <= 3 && !isCurrentUser ? 'text-white/80' : 'text-gray-600'}`}>
            Level {player.level} • {player.streak} day streak
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-2xl font-bold ${rank <= 3 && !isCurrentUser ? 'text-white' : 'text-primary-600'}`}>
          {player.points}
        </p>
        <p className={`text-sm ${rank <= 3 && !isCurrentUser ? 'text-white/80' : 'text-gray-500'}`}>
          points
        </p>
      </div>
    </div>
  )
}

export default LeaderboardCard
