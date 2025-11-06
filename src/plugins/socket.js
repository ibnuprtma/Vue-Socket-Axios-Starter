import { io } from 'socket.io-client'

let socket = null

export const socketPlugin = {
  install(app, options = {}) {
    const socketUrl = options.url || import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001'
    
    socket = io(socketUrl, {
      autoConnect: false,
      reconnection: false, // Disable auto-reconnection to prevent spam errors
      reconnectionDelay: 1000,
      reconnectionAttempts: 3,
      timeout: 5000,
      ...options.config
    })

    // Make socket available globally
    app.config.globalProperties.$socket = socket
    app.provide('socket', socket)
  }
}

// Export socket instance for direct use
export function useSocket() {
  return socket
}

// Export connection helpers
export function connectSocket() {
  if (socket && !socket.connected) {
    socket.connect()
  }
}

export function disconnectSocket() {
  if (socket && socket.connected) {
    socket.disconnect()
  }
}

