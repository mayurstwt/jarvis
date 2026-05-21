import { Worker } from 'bullmq'
import { redis } from '@/lib/redis'
import { StrategyRunner } from '@/engine/strategy/strategy-runner'

export const strategyWorker = new Worker(
  'strategy-queue',
  async (job) => {
    const { userId, symbol } = job.data
    console.log(`Worker processing strategy for ${symbol} (User: ${userId})`)
    await StrategyRunner.run(userId, symbol)
  },
  { connection: redis }
)

strategyWorker.on('completed', (job) => {
  console.log(`Strategy job ${job.id} completed`)
})

strategyWorker.on('failed', (job, err) => {
  console.error(`Strategy job ${job?.id} failed: ${err.message}`)
})
