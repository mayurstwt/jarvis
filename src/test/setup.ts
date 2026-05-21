import '@testing-library/jest-dom'
import { vi } from 'vitest'

vi.mock('@/lib/prisma', () => ({
  default: {
    wallet: {
      findUnique: vi.fn(),
      update: vi.fn(),
      create: vi.fn(),
    },
    transaction: {
      create: vi.fn(),
    },
    user: {
      findUnique: vi.fn(),
    },
    order: {
      create: vi.fn(),
      update: vi.fn(),
    },
    holding: {
      findUnique: vi.fn(),
      update: vi.fn(),
      create: vi.fn(),
    },
    $transaction: vi.fn((callback) => callback({
      wallet: {
        findUnique: vi.fn(),
        update: vi.fn(),
        create: vi.fn(),
      },
      transaction: {
        create: vi.fn(),
      },
      holding: {
        findUnique: vi.fn(),
        update: vi.fn(),
        create: vi.fn(),
      },
      order: {
        create: vi.fn(),
        update: vi.fn(),
      }
    })),
  },
}))
