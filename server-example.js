// Contoh server untuk testing
// Install dependencies: npm install express socket.io cors

import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

const app = express()
const httpServer = createServer(app)

// Socket.io setup dengan CORS
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(cors())
app.use(express.json())

// Socket.io connection handler
io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id)

  // Send welcome message
  socket.emit('message', 'Welcome to the server!')

  // Handle message event
  socket.on('message', (data) => {
    console.log('📨 Received message:', data)
    
    // Echo back the message
    socket.emit('response', {
      echo: data,
      timestamp: new Date().toISOString(),
      server: 'Server received your message'
    })
  })

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id)
  })
})

// REST API Routes
app.get('/api/test', (req, res) => {
  res.json({
    message: 'Hello from API!',
    timestamp: new Date().toISOString(),
    method: 'GET'
  })
})

app.post('/api/test', (req, res) => {
  res.json({
    received: req.body,
    timestamp: new Date().toISOString(),
    method: 'POST',
    message: 'Data received successfully'
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

const PORT = 3001
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📡 Socket.io ready`)
  console.log(`🌐 API ready at http://localhost:${PORT}/api`)
})

