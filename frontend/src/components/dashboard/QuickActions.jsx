import { useNavigate } from 'react-router-dom'
import { FiArrowRight, FiTarget, FiTrendingUp, FiZap } from 'react-icons/fi'

export default function QuickActions() {
  const navigate = useNavigate()

  const actions = [
    {
      icon: FiTarget,
      label: 'Make a Prediction',
      description: 'Predict upcoming matches',
      onClick: () => navigate('/predictions'),
      color: 'from-blue-600 to-blue-400'
    },
    {
      icon: FiTrendingUp,
      label: 'Check Leaderboard',
      description: 'See global rankings',
      onClick: () => navigate('/leaderboard'),
      color: 'from-purple-600 to-purple-400'
    },
    {
      icon: FiZap,
      label: 'Daily Challenge',
      description: 'Complete today\'s challenge',
      onClick: () => navigate('/predictions'),
      color: 'from-orange-600 to-orange-400'
    }
  ]

  return (
    <div className="space-y-3">
      {actions.map((action, idx) => (
        <button
          key={idx}
          onClick={action.onClick}
          className={`w-full bg-gradient-to-r ${action.color} hover:opacity-90 text-white rounded-lg p-4 transition-all transform hover:scale-105 flex items-center justify-between group`}
        >
          <div className="flex items-center gap-3">
            <action.icon className="text-xl" />
            <div className="text-left">
              <p className="font-semibold text-sm">{action.label}</p>
              <p className="text-xs opacity-90">{action.description}</p>
            </div>
          </div>
          <FiArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      ))}
    </div>
  )
}
