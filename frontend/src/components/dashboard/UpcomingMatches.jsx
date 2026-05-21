import { useNavigate } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'

export default function UpcomingMatches({ matches }) {
  const navigate = useNavigate()

  if (!matches || matches.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-8 border border-purple-500/20 text-center">
        <p className="text-gray-400">No upcoming matches</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Upcoming Matches</h3>
        <button
          onClick={() => navigate('/predictions')}
          className="text-purple-400 hover:text-purple-300 text-sm font-semibold flex items-center gap-1"
        >
          View All <FiChevronRight className="text-lg" />
        </button>
      </div>

      <div className="space-y-3">
        {matches.map(match => (
          <div
            key={match._id}
            className="bg-gradient-to-r from-slate-700/50 to-slate-600/30 rounded-lg p-4 hover:from-slate-700/70 hover:to-slate-600/50 transition cursor-pointer"
            onClick={() => navigate('/predictions')}
          >
            <div className="flex justify-between items-center">
              <div className="flex-1">
                <p className="text-gray-400 text-xs mb-1">{match.sport}</p>
                <p className="text-white font-semibold">
                  {match.teams?.[0]} vs {match.teams?.[1]}
                </p>
              </div>
              <div className="text-right">
                <p className="text-purple-400 text-xs font-semibold">
                  {match.date ? formatDistanceToNow(new Date(match.date), { addSuffix: true }) : 'TBD'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate('/predictions')}
        className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 rounded-lg transition"
      >
        Make Predictions
      </button>
    </div>
  )
}
