export default function LeaderboardTable({ leaderboard, currentUserId, timeRange }) {
  const getPointsField = () => {
    if (timeRange === 'weekly') return 'pointsThisWeek'
    if (timeRange === 'monthly') return 'pointsThisMonth'
    return 'points'
  }

  const pointsField = getPointsField()

  return (
    <div className="bg-slate-800/50 backdrop-blur-lg rounded-lg border border-purple-500/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-purple-500/20 bg-slate-700/30">
              <th className="px-6 py-4 text-left text-gray-300 font-semibold text-sm">Rank</th>
              <th className="px-6 py-4 text-left text-gray-300 font-semibold text-sm">Player</th>
              <th className="px-6 py-4 text-left text-gray-300 font-semibold text-sm">Level</th>
              <th className="px-6 py-4 text-right text-gray-300 font-semibold text-sm">Points</th>
              <th className="px-6 py-4 text-right text-gray-300 font-semibold text-sm">Streak</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-500/10">
            {leaderboard.map((entry, idx) => {
              const isCurrentUser = entry._id === currentUserId
              const rowBg = isCurrentUser
                ? 'bg-purple-600/20 border-l-4 border-purple-600'
                : idx < 3
                ? 'bg-slate-700/20 hover:bg-slate-700/30'
                : 'hover:bg-slate-700/20'

              const rankColor = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : ''

              return (
                <tr key={entry._id} className={`${rowBg} transition`}>
                  <td className="px-6 py-4">
                    <span className="text-lg font-bold">
                      {rankColor ? rankColor : `#${idx + 1}`}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className={`font-semibold ${isCurrentUser ? 'text-purple-300' : 'text-white'}`}>
                        {entry.name}
                      </p>
                      <p className="text-gray-400 text-xs">{entry.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Level {entry.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-bold text-yellow-400 text-lg">
                      {entry[pointsField] || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-orange-400 font-semibold">
                      🔥 {entry.streak || 0}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {leaderboard.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No players on the leaderboard yet</p>
        </div>
      )}
    </div>
  )
}
