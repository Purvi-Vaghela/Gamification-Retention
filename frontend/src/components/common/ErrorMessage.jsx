import { FiAlertCircle } from 'react-icons/fi'

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="card bg-red-50 border-2 border-red-200">
      <div className="flex items-start space-x-3">
        <FiAlertCircle className="text-2xl text-red-600 mt-1" />
        <div className="flex-1">
          <h3 className="font-bold text-red-800 mb-1">Error</h3>
          <p className="text-red-700">{message}</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ErrorMessage
