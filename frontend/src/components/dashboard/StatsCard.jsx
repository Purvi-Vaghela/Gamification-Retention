const StatsCard = ({ icon: Icon, title, value, color = 'blue', subtitle }) => {
  const colorClasses = {
    blue: 'from-blue-50 to-blue-100 border-blue-200 text-blue-600',
    purple: 'from-purple-50 to-purple-100 border-purple-200 text-purple-600',
    orange: 'from-orange-50 to-orange-100 border-orange-200 text-orange-600',
    green: 'from-green-50 to-green-100 border-green-200 text-green-600',
    red: 'from-red-50 to-red-100 border-red-200 text-red-600',
    yellow: 'from-yellow-50 to-yellow-100 border-yellow-200 text-yellow-600'
  }

  return (
    <div className={`card bg-gradient-to-br border-2 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className={`text-3xl font-bold ${colorClasses[color].split(' ')[2]}`}>{value}</p>
          {subtitle && <p className={`text-xs font-medium mt-1 ${colorClasses[color].split(' ')[2]}`}>{subtitle}</p>}
        </div>
        {Icon && <Icon className={`text-5xl opacity-50 ${colorClasses[color].split(' ')[2]}`} />}
      </div>
    </div>
  )
}

export default StatsCard
