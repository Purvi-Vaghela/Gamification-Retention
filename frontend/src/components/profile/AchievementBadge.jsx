const AchievementBadge = ({ achievement }) => {
  return (
    <div
      className={`p-4 rounded-lg text-center transition-all ${
        achievement.unlocked
          ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-300'
          : 'bg-gray-100 opacity-50 grayscale'
      }`}
    >
      <div className="text-4xl mb-2">{achievement.icon}</div>
      <p className="font-bold text-gray-800 text-sm">{achievement.name}</p>
      <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
      {achievement.unlocked ? (
        <span className="inline-block mt-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
          Unlocked ✓
        </span>
      ) : (
        <span className="inline-block mt-2 bg-gray-400 text-white text-xs px-2 py-1 rounded-full">
          Locked 🔒
        </span>
      )}
    </div>
  )
}

export default AchievementBadge
