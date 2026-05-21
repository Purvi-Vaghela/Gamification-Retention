import { LEVELS } from './constants'

/**
 * Get level information based on points
 */
export const getLevelInfo = (points) => {
  return LEVELS.find(level => points >= level.minPoints && points <= level.maxPoints) || LEVELS[0]
}

/**
 * Calculate progress to next level
 */
export const getProgressToNextLevel = (points, currentLevel) => {
  const levelInfo = LEVELS.find(l => l.level === currentLevel)
  const nextLevelInfo = LEVELS.find(l => l.level === currentLevel + 1)
  
  if (!nextLevelInfo) return 100 // Max level reached
  
  const prevThreshold = levelInfo?.minPoints || 0
  const nextThreshold = nextLevelInfo.minPoints
  const progress = ((points - prevThreshold) / (nextThreshold - prevThreshold)) * 100
  
  return Math.min(Math.max(progress, 0), 100)
}

/**
 * Format date to readable string
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

/**
 * Format time to readable string
 */
export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

/**
 * Format date and time together
 */
export const formatDateTime = (date) => {
  return `${formatDate(date)} at ${formatTime(date)}`
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export const getRelativeTime = (date) => {
  const now = new Date()
  const past = new Date(date)
  const diffInSeconds = Math.floor((now - past) / 1000)
  
  if (diffInSeconds < 60) return 'just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`
  
  return formatDate(date)
}

/**
 * Check if match is starting soon (within 1 hour)
 */
export const isMatchStartingSoon = (matchDate) => {
  const now = new Date()
  const match = new Date(matchDate)
  const diffInMinutes = (match - now) / (1000 * 60)
  
  return diffInMinutes > 0 && diffInMinutes <= 60
}

/**
 * Check if prediction is still allowed
 */
export const canMakePrediction = (matchDate) => {
  const now = new Date()
  const match = new Date(matchDate)
  
  return match > now
}

/**
 * Get rank suffix (1st, 2nd, 3rd, etc.)
 */
export const getRankSuffix = (rank) => {
  if (rank === 1) return '1st'
  if (rank === 2) return '2nd'
  if (rank === 3) return '3rd'
  return `${rank}th`
}

/**
 * Get rank emoji
 */
export const getRankEmoji = (rank) => {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return '🏅'
}

/**
 * Calculate accuracy percentage
 */
export const calculateAccuracy = (correct, total) => {
  if (total === 0) return 0
  return ((correct / total) * 100).toFixed(1)
}

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Get initials from name
 */
export const getInitials = (name) => {
  if (!name) return '?'
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

/**
 * Format number with commas
 */
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * Get color class based on status
 */
export const getStatusColor = (status) => {
  const colors = {
    pending: 'gray',
    correct: 'green',
    incorrect: 'red',
    live: 'blue',
    completed: 'gray',
    upcoming: 'purple'
  }
  return colors[status] || 'gray'
}

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate random color for avatar
 */
export const getRandomColor = () => {
  const colors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500'
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}
