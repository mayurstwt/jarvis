import { redis } from '@/lib/redis'

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR'
  read: boolean
  createdAt: Date
}

export class NotificationService {
  static async notify(userId: string, notification: Omit<Notification, 'id' | 'read' | 'createdAt' | 'userId'>) {
    const fullNotification: Notification = {
      ...notification,
      userId,
      id: Math.random().toString(36).substring(7),
      read: false,
      createdAt: new Date()
    }

    // Store in Redis for quick access (or DB for persistence)
    await redis.lpush(`notifications:${userId}`, JSON.stringify(fullNotification))
    await redis.ltrim(`notifications:${userId}`, 0, 49) // Keep last 50
    
    // We'll also emit via socket in the future
    console.log(`Notification for ${userId}: [${notification.type}] ${notification.title}`)
    return fullNotification
  }

  static async getNotifications(userId: string): Promise<Notification[]> {
    const data = await redis.lrange(`notifications:${userId}`, 0, -1)
    return data.map(item => JSON.parse(item))
  }
}
