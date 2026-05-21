const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="card text-center py-12">
      {Icon && <Icon className="text-6xl text-gray-300 mx-auto mb-4" />}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      {description && <p className="text-gray-600 mb-4">{description}</p>}
      {action && (
        <button onClick={action.onClick} className="btn-primary">
          {action.label}
        </button>
      )}
    </div>
  )
}

export default EmptyState
