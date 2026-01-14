import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PropertyUnit, FinancialMetric, Transaction } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStrategicAnalysisStream = async function* (
  context: string,
  data: PropertyUnit[] | FinancialMetric[],
  transactions?: Transaction[]
) {
  try {
    const modelId = 'gemini-3-flash-preview'; 
    
    let dataContext = `Obyektlar va Moliya: ${JSON.stringify(data.slice(0, 30))}`;
    if (transactions && transactions.length > 0) {
        dataContext += `\nTranzaksiyalar va Xarajatlar: ${JSON.stringify(transactions.slice(0, 30))}`;
    }

    const prompt = `
      Siz "Arash" tizimi uchun Ko'chmas mulk investitsiyalari bo'yicha ekspert va Obyektlar boshqaruvchisi sun'iy intellektisiz.
      
      FOYDALANUVCHI SO'ROVI: "${context}"
      
      MA'LUMOTLAR BAZASI:
      ${dataContext}
      
      VAZIFA:
      Foydalanuvchi so'roviga asosan chuqur tahlil qiling. Barcha raqamlar ma'lumotlar bazasidan olinsin.
      
      QUYIDAGI ANALIZ TURLARINI O'ZBEK TILIDA BAJARING:
      1. Xonani bo'lish vs Butunligicha berish.
      2. Bandlik Bashorati (Occupancy Forecast).
      3. Ketish Xavfi (Churn Prediction).
      4. Xarajatlarni Optimallashtirish.

      MUHIM QOIDA:
      - Javob faqat O'ZBEK tilida bo'lsin.
      - Professional va korporativ ohangda javob bering.
      - Markdown formatidan foydalaning.
      - Asosiy xulosalarni **qalin** qilib belgilang.
    `;

    const result = await ai.models.generateContentStream({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: "Siz Arash uchun katta moliyaviy tahlilchi va ko'chmas mulk strategisiz. Javobingiz faqat o'zbek tilida, aniq va professional bo'lishi shart.",
        thinkingConfig: { thinkingBudget: 0 } // Latency is priority
      }
    });

    for await (const chunk of result) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("AI Service Error:", error);
    yield "AI Tahlil xizmati vaqtincha ishlamayapti.";
  }
};