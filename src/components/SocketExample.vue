<template>
  <div class="socket-card">
    <h2>Socket.io Example</h2>
    <div class="status">
      <span :class="['status-indicator', 
        isConnected ? 'connected' : 
        isConnecting ? 'connecting' : 
        hasError ? 'error' : 'disconnected']"></span>
      <span>{{ 
        isConnected ? 'Connected' : 
        isConnecting ? 'Connecting...' : 
        hasError ? 'Connection Error' : 'Disconnected' 
      }}</span>
    </div>
    
    <div v-if="errorMessage" class="error-message">
      <strong>Error:</strong> {{ errorMessage }}
      <div class="error-hint">
        Pastikan server Socket.io berjalan di <code>{{ socketUrl }}</code>
      </div>
    </div>
    
    <div class="controls">
      <button @click="connect" :disabled="isConnected || isConnecting">
        {{ isConnecting ? 'Connecting...' : 'Connect' }}
      </button>
      <button @click="disconnect" :disabled="!isConnected">Disconnect</button>
      <button @click="sendMessage" :disabled="!isConnected">Send Test Message</button>
    </div>

    <div class="messages">
      <h3>Messages ({{ messages.length }})</h3>
      <div class="message-list">
        <div v-for="(msg, index) in messages" :key="index" class="message">
          <span class="timestamp">{{ msg.timestamp }}</span>
          <span class="content">{{ msg.content }}</span>
        </div>
      </div>
    </div>

    <input 
      v-model="messageInput" 
      @keyup.enter="sendCustomMessage"
      placeholder="Type a message..."
      class="message-input"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useSocket, connectSocket, disconnectSocket } from '../plugins/socket'

const socket = useSocket()
const isConnected = ref(false)
const isConnecting = ref(false)
const hasError = ref(false)
const errorMessage = ref('')
const messages = ref([])
const messageInput = ref('')
const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001'

const connect = () => {
  if (socket) {
    isConnecting.value = true
    hasError.value = false
    errorMessage.value = ''
    
    // Set timeout untuk connection error
    const timeout = setTimeout(() => {
      if (!socket.connected) {
        isConnecting.value = false
        hasError.value = true
        errorMessage.value = 'Connection timeout. Server mungkin tidak berjalan.'
        addMessage('❌ Connection failed: Server tidak dapat dijangkau')
      }
    }, 5000)
    
    socket.connect()
    
    // Clear timeout jika berhasil connect
    socket.once('connect', () => {
      clearTimeout(timeout)
      isConnecting.value = false
    })
  }
}

const disconnect = () => {
  if (socket) {
    socket.disconnect()
  }
}

const sendMessage = () => {
  if (socket && socket.connected) {
    socket.emit('message', { 
      text: 'Hello from Vue!',
      timestamp: new Date().toISOString()
    })
  }
}

const sendCustomMessage = () => {
  if (socket && socket.connected && messageInput.value.trim()) {
    socket.emit('message', {
      text: messageInput.value,
      timestamp: new Date().toISOString()
    })
    messageInput.value = ''
  }
}

const addMessage = (content) => {
  messages.value.push({
    content,
    timestamp: new Date().toLocaleTimeString()
  })
  // Keep only last 20 messages
  if (messages.value.length > 20) {
    messages.value.shift()
  }
}

onMounted(() => {
  if (socket) {
    socket.on('connect', () => {
      isConnected.value = true
      isConnecting.value = false
      hasError.value = false
      errorMessage.value = ''
      addMessage('✅ Connected to server')
    })

    socket.on('disconnect', () => {
      isConnected.value = false
      addMessage('❌ Disconnected from server')
    })

    socket.on('connect_error', (error) => {
      isConnecting.value = false
      isConnected.value = false
      hasError.value = true
      errorMessage.value = error.message || 'Tidak dapat terhubung ke server'
      addMessage(`❌ Connection error: ${error.message}`)
    })

    socket.on('error', (error) => {
      hasError.value = true
      errorMessage.value = error.message || 'Socket error occurred'
      addMessage(`❌ Error: ${error.message}`)
    })

    socket.on('message', (data) => {
      addMessage(`📨 Received: ${typeof data === 'string' ? data : JSON.stringify(data)}`)
    })

    socket.on('response', (data) => {
      addMessage(`📬 Response: ${JSON.stringify(data)}`)
    })
  }
})

onUnmounted(() => {
  if (socket) {
    socket.off('connect')
    socket.off('disconnect')
    socket.off('connect_error')
    socket.off('error')
    socket.off('message')
    socket.off('response')
  }
})
</script>

<style scoped>
.socket-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-bottom: 15px;
  color: #333;
}

.status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 8px;
}

.status-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}

.status-indicator.connected {
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
}

.status-indicator.disconnected {
  background: #ef4444;
}

.status-indicator.connecting {
  background: #f59e0b;
  animation: pulse 2s infinite;
}

.status-indicator.error {
  background: #ef4444;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  background: #667eea;
  color: white;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

button:hover:not(:disabled) {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.messages {
  margin-bottom: 15px;
}

.messages h3 {
  font-size: 1rem;
  margin-bottom: 10px;
  color: #666;
}

.message-list {
  max-height: 200px;
  overflow-y: auto;
  background: #f9f9f9;
  border-radius: 6px;
  padding: 10px;
}

.message {
  display: flex;
  gap: 10px;
  padding: 5px 0;
  border-bottom: 1px solid #eee;
  font-size: 0.9rem;
}

.message:last-child {
  border-bottom: none;
}

.timestamp {
  color: #999;
  font-size: 0.8rem;
  min-width: 80px;
}

.content {
  color: #333;
  flex: 1;
}

.message-input {
  width: 100%;
  padding: 10px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.message-input:focus {
  outline: none;
  border-color: #667eea;
}

.error-message {
  background: #fee;
  border: 1px solid #fcc;
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 15px;
  color: #c33;
}

.error-message strong {
  display: block;
  margin-bottom: 8px;
}

.error-hint {
  margin-top: 8px;
  font-size: 0.9rem;
  color: #666;
}

.error-hint code {
  background: #fff;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
  color: #c33;
}
</style>

