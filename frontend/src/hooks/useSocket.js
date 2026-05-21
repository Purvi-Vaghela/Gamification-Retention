import { useEffect, useRef } from 'react'
import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'

export const useSocket = (events = {}) => {
  const socketRef = useRef(null)

  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io(SOCKET_URL, {
      auth: {
        token: localStorage.getItem('token')
      },
      transports: ['websocket']
    })

    // Register event listeners
    Object.entries(events).forEach(([event, handler]) => {
      socketRef.current.on(event, handler)
    })

    // Connection events
    socketRef.current.on('connect', () => {
      console.log('Socket connected')
    })

    socketRef.current.on('disconnect', () => {
      console.log('Socket disconnected')
    })

    socketRef.current.on('error', (error) => {
      console.error('Socket error:', error)
    })

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [])

  const emit = (event, data) => {
    if (socketRef.current) {
      socketRef.current.emit(event, data)
    }
  }

  return { socket: socketRef.current, emit }
}
