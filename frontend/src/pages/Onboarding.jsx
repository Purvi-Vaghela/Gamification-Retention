import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import authService from '../services/authService'
import { GiTrophy } from 'react-icons/gi'
import { FiCheck } from 'react-icons/fi'

const Onboarding = () => {
  const navigate = useNavigate()
  const { updateUser } = useAuth()
  const [selectedTeams, setSelectedTeams] = useState([])
  const [loading, setLoading] = useState(false)

  const teams = [
    'Mumbai Indians',
    'Chennai Super Kings',
    'Royal Challengers Bangalore',
    'Kolkata Knight Riders',
    'Delhi Capitals',
    'Punjab Kings',
    'Rajasthan Royals',
    'Sunrisers Hyderabad',
    'Gujarat Titans',
    'Lucknow Super Giants'
  ]

  const toggleTeam = (team) => {
    setSelectedTeams(prev =>
      prev.includes(team)
        ? prev.filter(t => t !== team)
        : [...prev, team]
    )
  }

  const handleComplete = async () => {
    console.log('Starting onboarding completion...')
    console.log('Selected teams:', selectedTeams)
    
    setLoading(true)
    try {
      console.log('Calling completeOnboarding API...')
      const response = await authService.completeOnboarding({
        favoriteTeams: selectedTeams,
        favoriteSports: ['cricket'],
        notificationsEnabled: true
      })
      
      console.log('Onboarding response:', response)
      console.log('Updating user...')
      updateUser({ onboardingCompleted: true })
      
      console.log('Navigating to dashboard...')
      // Force navigation
      setTimeout(() => {
        navigate('/dashboard', { replace: true })
      }, 100)
    } catch (error) {
      console.error('Failed to complete onboarding:', error)
      console.error('Error details:', error.response?.data)
      alert('Error completing onboarding: ' + (error.response?.data?.message || error.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <GiTrophy className="text-7xl text-white mx-auto mb-4 drop-shadow-lg" />
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to StreakMaster!</h1>
          <p className="text-white/90">Choose your favorite IPL teams</p>
        </div>

        {/* Content Card */}
        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-2">Choose Your Teams</h2>
          <p className="text-gray-400 mb-6">Select your favorite IPL teams to personalize your experience</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {teams.map((team) => (
              <button
                key={team}
                onClick={() => toggleTeam(team)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedTeams.includes(team)
                    ? 'border-purple-500 bg-purple-600/20 shadow-lg shadow-purple-500/20'
                    : 'border-slate-600 hover:border-slate-500 bg-slate-700/30'
                }`}
              >
                <p className="font-semibold text-white text-sm">{team}</p>
                {selectedTeams.includes(team) && (
                  <FiCheck className="text-purple-400 mt-2" />
                )}
              </button>
            ))}
          </div>

          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-4 border border-purple-500/30 mb-6">
            <p className="text-white text-sm">
              <span className="font-semibold">💡 Tip:</span> You can select multiple teams! We'll show you predictions and updates for your favorite teams.
            </p>
          </div>

          <button
            onClick={handleComplete}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition duration-200 transform hover:scale-105 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Setting up...
              </span>
            ) : selectedTeams.length > 0 ? (
              `Continue with ${selectedTeams.length} team${selectedTeams.length > 1 ? 's' : ''}`
            ) : (
              'Skip for now'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding
