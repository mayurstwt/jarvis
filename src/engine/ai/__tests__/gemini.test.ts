import { describe, it, expect, vi } from 'vitest'
import { GeminiService } from '../gemini'

vi.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: vi.fn().mockImplementation(function() {
      return {
        getGenerativeModel: vi.fn().mockReturnValue({
          generateContent: vi.fn().mockResolvedValue({
            response: {
              text: () => 'Mocked AI Response'
            }
          })
        })
      }
    })
  }
})

describe('GeminiService', () => {
  it('should generate content correctly', async () => {
    const service = new GeminiService('fake-key')
    const response = await service.analyzeStock('INFY', 1500, 'BUY')
    expect(response).toBe('Mocked AI Response')
  })
})
