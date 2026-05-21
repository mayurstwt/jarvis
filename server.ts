import { createServer } from 'http'
import { Server } from 'socket.io'
import { strategyWorker } from './src/workers/strategy.worker'
import { fyersDataSocket } from 'fyers-api-v3'
import { Redis } from 'ioredis'

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379')

const httpServer = createServer()
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
})

const startFyersSocket = async () => {
  const appId = process.env.FYERS_CLIENT_ID
  const accessToken = await redis.get('fyers_access_token') || process.env.FYERS_ACCESS_TOKEN

  if (!appId || !accessToken) {
    console.log('FYERS credentials missing, using mock data for sockets')
    return null
  }

  // FYERS Format: "APP_ID:ACCESS_TOKEN"
  const socketToken = `${appId}:${accessToken}`
  const dataSocket = new fyersDataSocket(socketToken, "./logs", true)

  dataSocket.on("connect", () => {
    console.log("Connected to FYERS Data Socket")
    dataSocket.subscribe(["NSE:RELIANCE-EQ", "NSE:TCS-EQ", "NSE:INFY-EQ", "NSE:HDFCBANK-EQ", "NSE:ICICIBANK-EQ"])
    dataSocket.autoreconnect()
  })

  dataSocket.on("message", (message) => {
    // Transform FYERS message to our format
    if (message.symbol) {
      const symbol = message.symbol.split(':')[1].split('-')[0]
      io.emit('market-update', {
        symbol,
        price: message.ltp,
        timestamp: new Date()
      })
    }
  })

  dataSocket.on("error", (err) => {
    console.error("FYERS Socket Error:", err)
  })

  dataSocket.connect()
  return dataSocket
}

let fyersSocket: any = null

io.on('connection', async (socket) => {
  console.log('Client connected:', socket.id)

  if (!fyersSocket) {
    fyersSocket = await startFyersSocket()
  }

  // Fallback mock updates if FYERS socket isn't running
  const mockInterval = setInterval(() => {
    if (!fyersSocket) {
      socket.emit('market-update', {
        symbol: 'RELIANCE',
        price: 2500 + (Math.random() - 0.5) * 10,
        timestamp: new Date()
      })
    }
  }, 1000)

  socket.on('disconnect', () => {
    clearInterval(mockInterval)
    console.log('Client disconnected')
  })
})

const PORT = process.env.WS_PORT || 3001
httpServer.listen(PORT, () => {
  console.log(`WebSocket Server running on port ${PORT}`)
})

console.log('Strategy Worker started')
