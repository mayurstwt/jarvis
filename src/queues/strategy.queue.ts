import { Queue } from 'bullmq'
import { redis } from '@/lib/redis'

export const strategyQueue = new Queue('strategy-queue', {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000,
    },
  },
})

export const addStrategyJob = async (userId: string, symbol: string) => {
  await strategyQueue.add('analyze-strategy', { userId, symbol }, {
    repeat: {
      every: 60000, // Every 1 minute
    },
  })
}
