import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useGame } from '../../context/GameContext'
import {
  FiHome,
  FiTarget,
  FiTrendingUp,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiAward
} from 'react-icons/fi'
import { GiFire } from 'react-icons/gi'

export default function Navbar() {
  const { user, logout } = useAuth()
  const gameContext = useGame()
  const { stats = { points: 0, streak: 0, level: 1, rank: null } } = gameContext || {}
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/predictions', label: 'Predictions', icon: FiTarget },
    { path: '/leaderboard', label: 'Leaderboard', icon: FiTrendingUp },
    { path: '/profile', label: 'Profile', icon: FiUser }
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-slate-900/95 backdrop-blur-lg border-b border-purple-500/20 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg group-hover:shadow-lg group-hover:shadow-purple-500/50 transition">
              <span className="text-white font-bold text-lg">⚡</span>
            </div>
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              StreakMaster
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isActive(item.path)
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/50'
                      : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="text-lg" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Stats and User Menu */}
          <div className="hidden md:flex items-center gap-4">
            {/* Stats Display */}
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-1">
                <FiAward className="text-yellow-400" />
                <span className="text-sm text-gray-300">{stats.points}</span>
              </div>
              <div className="h-4 w-px bg-gray-600"></div>
              <div className="flex items-center gap-1">
                <GiFire className="text-orange-400" />
                <span className="text-sm text-gray-300">{stats.streak}</span>
              </div>
            </div>

            {/* User Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`}
                  alt="avatar"
                  className="w-6 h-6 rounded-full"
                />
                <span className="hidden sm:inline">{user?.name?.split(' ')[0]}</span>
              </button>

              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-purple-500/30 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 transition"
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-gray-300 hover:text-red-400 hover:bg-slate-700/50 transition flex items-center gap-2"
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gray-400 hover:text-white transition"
          >
            {mobileOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-purple-500/20 pt-4">
            {navItems.map(item => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    isActive(item.path)
                      ? 'bg-purple-600/20 text-purple-300'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="text-lg" />
                  <span>{item.label}</span>
                </Link>
              )
            })}

            <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-lg border border-purple-500/20 mt-4">
              <div className="flex items-center gap-1">
                <FiAward className="text-yellow-400" />
                <span className="text-sm text-gray-300">{stats.points}</span>
              </div>
              <span className="text-gray-500">•</span>
              <div className="flex items-center gap-1">
                <GiFire className="text-orange-400" />
                <span className="text-sm text-gray-300">{stats.streak}</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-gray-300 hover:text-red-400 hover:bg-slate-700/50 transition flex items-center gap-2 mt-4"
            >
              <FiLogOut /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
