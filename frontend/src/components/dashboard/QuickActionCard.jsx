import { Link } from 'react-router-dom'

const QuickActionCard = ({ to, icon: Icon, title, description, color = 'primary' }) => {
  const colorClasses = {
    primary: 'from-primary-50 to-primary-100 border-primary-200 text-primary-600',
    purple: 'from-purple-50 to-purple-100 border-purple-200 text-purple-600',
    green: 'from-green-50 to-green-100 border-green-200 text-green-600',
    orange: 'from-orange-50 to-orange-100 border-orange-200 text-orange-600'
  }

  return (
    <Link
      to={to}
      className={`card hover:shadow-xl transition-shadow cursor-pointer bg-gradient-to-br border-2 ${colorClasses[color]}`}
    >
      {Icon && <Icon className={`text-4xl mb-3 ${colorClasses[color].split(' ')[2]}`} />}
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </Link>
  )
}

export default QuickActionCard
