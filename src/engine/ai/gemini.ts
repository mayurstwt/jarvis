import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  async analyzeStock(symbol: string, price: number, signal: string, news: string[] = []) {
    const prompt = `You are a professional trading assistant named Jarvis. 
    The current price of ${symbol} is ₹${price}. 
    Our strategy engine has generated a ${signal} signal.
    Recent News Headlines: ${news.join(' | ')}
    Consider the news sentiment in your analysis. 
    Briefly explain what this means for a beginner trader and provide a confidence score from 1-10.`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  }

  async chat(message: string, context: string) {
    const prompt = `Context: ${context}\n\nUser: ${message}\n\nJarvis:`;
    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  }
}
