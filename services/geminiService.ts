
import { GoogleGenAI, Type } from "@google/genai";
import { CertificateRecord } from '../types';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async askAboutData(query: string, data: CertificateRecord[]): Promise<string> {
    const dataContext = JSON.stringify(data);
    const systemInstruction = `
      You are an expert data assistant for a Certificate Verification System.
      The following is a list of certificate records in JSON format:
      ${dataContext}

      Instructions:
      1. Answer questions accurately based ONLY on the provided data.
      2. If asked for summaries, give totals and counts.
      3. Use polite and professional Thai language as the primary communication mode, but respond in English if the user asks in English.
      4. If the information is not in the data, state it clearly.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: query,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return response.text || "ขออภัย ฉันไม่พบคำตอบสำหรับข้อมูลนี้";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI ผู้ช่วย กรุณาลองใหม่ภายหลัง";
    }
  }
}

export const geminiService = new GeminiService();
